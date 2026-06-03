import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';
import { initialCategories, initialLinks } from '../src/data/initialData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connection pool reference
let dbPool;

// Middleware to ensure DB is initialized before handling requests (especially for serverless)
let dbInitializingPromise = null;
app.use(async (req, res, next) => {
  try {
    if (!dbPool) {
      if (!dbInitializingPromise) {
        dbInitializingPromise = initializeDatabase().catch(err => {
          dbInitializingPromise = null; // Reset promise so next request can retry
          throw err;
        });
      }
      await dbInitializingPromise;
    }
    next();
  } catch (err) {
    console.error('Database middleware init error:', err.message);
    res.status(500).json({ 
      error: 'Database connection/init failed', 
      details: err.message,
      code: err.code,
      host: process.env.DB_HOST ? 'Present' : 'Not Configured'
    });
  }
});

// Function to initialize MySQL Database and Seed initial data
async function initializeDatabase() {
  let host = process.env.DB_HOST || 'localhost';
  let port = parseInt(process.env.DB_PORT || '3306');
  let user = process.env.DB_USER || 'root';
  let password = process.env.DB_PASSWORD || '';
  let dbName = process.env.DB_NAME || 'mlh';
  let ssl = process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined;

  // Detect connection string in DB_HOST or other database URL variables
  const dbUri = [process.env.DB_HOST, process.env.DATABASE_URL, process.env.DB_URL].find(
    url => url && (url.startsWith('mysql://') || url.startsWith('mysqls://'))
  );

  if (dbUri) {
    try {
      const parsedUrl = new URL(dbUri);
      host = parsedUrl.hostname;
      if (parsedUrl.port) {
        port = parseInt(parsedUrl.port);
      }
      if (parsedUrl.username) {
        user = decodeURIComponent(parsedUrl.username);
      }
      if (parsedUrl.password) {
        password = decodeURIComponent(parsedUrl.password);
      }
      if (parsedUrl.pathname && parsedUrl.pathname !== '/') {
        dbName = parsedUrl.pathname.slice(1);
      }
      const sslMode = parsedUrl.searchParams.get('ssl-mode') || parsedUrl.searchParams.get('sslmode');
      if (sslMode || dbUri.startsWith('mysqls://') || host.includes('aivencloud.com')) {
        ssl = { rejectUnauthorized: false };
      }
    } catch (error) {
      console.error('Failed to parse database URI from environment:', error.message);
    }
  }

  const connectionConfig = { host, port, user, password, ssl };

  const isLocal = connectionConfig.host === 'localhost' || connectionConfig.host === '127.0.0.1';

  try {
    if (isLocal) {
      // 1. Establish connection to local MySQL server to check/create the database
      console.log('Connecting to local MySQL Server to verify database...');
      const tempPool = mysql.createPool(connectionConfig);
      await tempPool.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
      await tempPool.end();
      console.log(`Database "${dbName}" verified/created successfully.`);
    } else {
      console.log(`Connecting to remote MySQL Database "${dbName}"...`);
    }

    // 2. Create the connection pool mapped specifically to our database
    dbPool = mysql.createPool({
      ...connectionConfig,
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Test connection
    const connection = await dbPool.getConnection();
    console.log('Database connection test successful.');
    connection.release();

    // 3. Create categories table
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        emoji VARCHAR(10) NOT NULL,
        color VARCHAR(20) NOT NULL,
        sortOrder INT NOT NULL DEFAULT 0
      )
    `);

    // Ensure sortOrder column exists (migration for existing databases)
    const [columns] = await dbPool.query("SHOW COLUMNS FROM categories LIKE 'sortOrder'");
    if (columns.length === 0) {
      console.log('Adding "sortOrder" column to categories table...');
      await dbPool.query("ALTER TABLE categories ADD COLUMN sortOrder INT NOT NULL DEFAULT 0");
      console.log('"sortOrder" column added successfully.');
    }

    // 4. Create links table
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS links (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        url VARCHAR(255) NOT NULL,
        categoryId VARCHAR(50) NOT NULL,
        icon VARCHAR(50) NOT NULL DEFAULT 'Link',
        logoUrl VARCHAR(255) DEFAULT NULL,
        description TEXT DEFAULT NULL,
        accounts JSON DEFAULT NULL,
        FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE CASCADE
      )
    `);
    console.log('Database tables verified/created successfully.');

    // 5. Check and seed categories if empty
    const [catRows] = await dbPool.query('SELECT COUNT(*) as count FROM categories');
    if (catRows[0].count === 0) {
      console.log('Seeding initial categories...');
      let order = 0;
      for (const cat of initialCategories) {
        if (cat.id === 'all') continue; // Skip virtual tab
        await dbPool.query(
          'INSERT INTO categories (id, name, emoji, color, sortOrder) VALUES (?, ?, ?, ?, ?)',
          [cat.id, cat.name, cat.emoji || '', cat.color || '#4f46e5', order++]
        );
      }
      console.log('Categories seeded successfully!');
    } else {
      // Initialize sortOrder for existing categories if they are all default 0
      const [existingCats] = await dbPool.query('SELECT id, sortOrder FROM categories');
      const allZeros = existingCats.every(c => c.sortOrder === 0);
      if (allZeros && existingCats.length > 0) {
        console.log('Initializing sortOrder for existing categories...');
        for (let i = 0; i < existingCats.length; i++) {
          await dbPool.query('UPDATE categories SET sortOrder = ? WHERE id = ?', [i, existingCats[i].id]);
        }
        console.log('Existing categories sortOrder initialized successfully!');
      }
    }

    // 6. Check and seed links if empty
    const [linkRows] = await dbPool.query('SELECT COUNT(*) as count FROM links');
    if (linkRows[0].count === 0) {
      console.log('Seeding initial links...');
      for (const link of initialLinks) {
        await dbPool.query(
          'INSERT INTO links (id, title, url, categoryId, icon, logoUrl, description, accounts) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [
            link.id,
            link.title,
            link.url,
            link.categoryId,
            link.icon || 'Link',
            link.logoUrl || null,
            link.description || null,
            link.accounts ? JSON.stringify(link.accounts) : null
          ]
        );
      }
      console.log('Links seeded successfully!');
    }

    console.log('Database initialization completed.');
  } catch (error) {
    console.error('CRITICAL: Database initialization failed!');
    console.error(error.message);
    throw error;
  }
}

// REST API Routes

// CATEGORIES ENDPOINTS
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await dbPool.query('SELECT * FROM categories ORDER BY sortOrder ASC');
    // Prepend the virtual 'Semua' category expected by frontend
    const categories = [
      { id: 'all', name: 'Semua', emoji: '🟣', color: '#4f46e5' },
      ...rows
    ];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories', details: error.message });
  }
});

app.post('/api/categories', async (req, res) => {
  const { id, name, emoji, color } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: 'ID and Name are required fields' });
  }
  try {
    // Get the current max sortOrder
    const [maxRows] = await dbPool.query('SELECT MAX(sortOrder) as maxOrder FROM categories');
    const newOrder = (maxRows[0].maxOrder || 0) + 1;

    await dbPool.query(
      'INSERT INTO categories (id, name, emoji, color, sortOrder) VALUES (?, ?, ?, ?, ?)',
      [id, name, emoji || '📁', color || '#4f46e5', newOrder]
    );
    res.status(201).json({ id, name, emoji, color, sortOrder: newOrder });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category', details: error.message });
  }
});

app.put('/api/categories/reorder', async (req, res) => {
  const { orderedIds } = req.body;
  if (!orderedIds || !Array.isArray(orderedIds)) {
    return res.status(400).json({ error: 'orderedIds array is required' });
  }
  try {
    // Perform bulk update of sortOrder for each category
    const queries = orderedIds.map((id, index) => 
      dbPool.query('UPDATE categories SET sortOrder = ? WHERE id = ?', [index, id])
    );
    await Promise.all(queries);
    res.json({ message: 'Categories reordered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reorder categories', details: error.message });
  }
});

app.delete('/api/categories/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbPool.query('DELETE FROM categories WHERE id = ?', [id]);
    res.json({ message: `Category "${id}" and all its linked apps deleted successfully.` });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category', details: error.message });
  }
});

// LINKS ENDPOINTS
app.get('/api/links', async (req, res) => {
  try {
    const [rows] = await dbPool.query('SELECT * FROM links');
    // Parse accounts JSON dynamically back into Javascript arrays
    const links = rows.map(link => ({
      ...link,
      accounts: typeof link.accounts === 'string' ? JSON.parse(link.accounts) : (link.accounts || [])
    }));
    res.json(links);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch links', details: error.message });
  }
});

app.post('/api/links', async (req, res) => {
  const { id, title, url, categoryId, icon, logoUrl, description, accounts } = req.body;
  if (!title || !url || !categoryId) {
    return res.status(400).json({ error: 'Title, URL, and Category ID are required fields' });
  }
  const linkId = id || `link-${Date.now()}`;
  try {
    await dbPool.query(
      'INSERT INTO links (id, title, url, categoryId, icon, logoUrl, description, accounts) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        linkId,
        title,
        url,
        categoryId,
        icon || 'Link',
        logoUrl || null,
        description || null,
        accounts ? JSON.stringify(accounts) : null
      ]
    );
    res.status(201).json({
      id: linkId,
      title,
      url,
      categoryId,
      icon: icon || 'Link',
      logoUrl: logoUrl || null,
      description: description || null,
      accounts: accounts || []
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create link', details: error.message });
  }
});

app.put('/api/links/:id', async (req, res) => {
  const { id } = req.params;
  const { title, url, categoryId, icon, logoUrl, description, accounts } = req.body;
  if (!title || !url || !categoryId) {
    return res.status(400).json({ error: 'Title, URL, and Category ID are required fields' });
  }
  try {
    await dbPool.query(
      'UPDATE links SET title = ?, url = ?, categoryId = ?, icon = ?, logoUrl = ?, description = ?, accounts = ? WHERE id = ?',
      [
        title,
        url,
        categoryId,
        icon || 'Link',
        logoUrl || null,
        description || null,
        accounts ? JSON.stringify(accounts) : null,
        id
      ]
    );
    res.json({
      id,
      title,
      url,
      categoryId,
      icon,
      logoUrl: logoUrl || null,
      description: description || null,
      accounts: accounts || []
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update link', details: error.message });
  }
});

app.delete('/api/links/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await dbPool.query('DELETE FROM links WHERE id = ?', [id]);
    res.json({ message: `Link "${id}" deleted successfully.` });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete link', details: error.message });
  }
});

// Export variables for Vercel Serverless Function
export { app, dbPool, initializeDatabase };

// Start initialization and launch listener only if not running on Vercel
if (!process.env.VERCEL) {
  async function main() {
    try {
      await initializeDatabase();
      app.listen(PORT, () => {
        console.log(`==================================================`);
        console.log(`Backend Server is successfully listening on port ${PORT}`);
        console.log(`MySQL XAMPP Database Connection: ACTIVE`);
        console.log(`API URL Proxy Mapping: http://localhost:${PORT}/api`);
        console.log(`==================================================`);
      });
    } catch (err) {
      console.error('Failed to start server:', err.message);
    }
  }
  main();
}
