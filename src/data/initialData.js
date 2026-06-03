export const initialCategories = [
  { id: 'all', name: 'Semua', emoji: '🟣', color: '#4f46e5' },
  { id: 'emis', name: 'EMIS', emoji: '🏫', color: '#6366f1' },
  { id: 'verval', name: 'VERVAL', emoji: '✅', color: '#00a389' },
  { id: 'ujian', name: 'UJIAN', emoji: '📄', color: '#4b5563' },
  { id: 'bos', name: 'BOS & BANTUAN', emoji: '💰', color: '#b45309' },
  { id: 'rapor', name: 'RAPOR & IJAZAH', emoji: '📊', color: '#a21caf' },
  { id: 'diri', name: 'PENGEMBANGAN DIRI', emoji: '⭐', color: '#ea580c' },
  { id: 'akreditasi', name: 'AKREDITASI', emoji: '🏅', color: '#d97706' },
  { id: 'hiburan', name: 'HIBURAN', emoji: '📺', color: '#7c2d12' }
];

export const initialLinks = [
  // Category: EMIS
  {
    id: 'emis-1',
    title: 'EMIS 4.0',
    url: 'https://emis.kemenag.go.id',
    categoryId: 'emis',
    icon: 'Database',
    description: 'Sistem pendataan pokok pendidikan Islam di lingkungan Kementerian Agama.',
    accounts: [
      { pengguna: 'Operator Lembaga', username: 'mi.cikembulan.op@kemenag.go.id', password: 'OpMadrasah2026' },
      { pengguna: 'Kepala Madrasah', username: 'mi.cikembulan.kamad@kemenag.go.id', password: 'KamadCikembulan2026' }
    ]
  },
  {
    id: 'emis-2',
    title: 'SIMPATIKA',
    url: 'https://simpatika.kemenag.go.id',
    categoryId: 'emis',
    icon: 'Users',
    description: 'Pusat layanan informasi pendidik dan tenaga kependidikan madrasah Kemenag.',
    accounts: [
      { pengguna: 'Operator SIMPATIKA', username: 'operator.cikembulan@gmail.com', password: 'SimpatikaOp2026' }
    ]
  },
  {
    id: 'emis-3',
    title: '• Login Admin',
    url: 'https://emis.kemenag.go.id/login',
    categoryId: 'emis',
    icon: 'Lock',
    description: 'Gerbang masuk khusus administrator lembaga untuk mengelola data kelembagaan.'
  },
  {
    id: 'emis-4',
    title: '• Login PTK',
    url: 'https://simpatika.kemenag.go.id/madrasah/home',
    categoryId: 'emis',
    icon: 'User',
    description: 'Akses portofolio digital mandiri bagi Guru dan Tenaga Kependidikan.'
  },
  {
    id: 'emis-5',
    title: 'EMIS GTK (New)',
    url: 'https://emis.kemenag.go.id/gtk',
    categoryId: 'emis',
    icon: 'GraduationCap',
    description: 'Layanan terpadu sinkronisasi data guru dan tenaga kependidikan madrasah.'
  },

  // Category: VERVAL
  {
    id: 'verval-1',
    title: 'SDM Pusdatin',
    url: 'https://sdm.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'Server',
    description: 'Pengelolaan data keanggotaan institusi dan hak akses sistem Pusdatin.'
  },
  {
    id: 'verval-2',
    title: 'PD Data',
    url: 'https://pd.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'FolderGit',
    description: 'Pangkalan data utama sinkronisasi dan verifikasi profil peserta didik nasional.'
  },
  {
    id: 'verval-3',
    title: 'Cek NISN',
    url: 'https://nisn.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'Search',
    description: 'Layanan publik pencarian dan validasi Nomor Induk Siswa Nasional.'
  },
  {
    id: 'verval-4',
    title: 'Verval PD',
    url: 'https://vervalpd.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'FileCheck',
    description: 'Sistem verifikasi, validasi, dan perbaikan data identitas peserta didik.'
  },
  {
    id: 'verval-5',
    title: 'Verval PTK',
    url: 'https://vervalptk.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'CheckCircle',
    description: 'Validasi data NUPTK, beban kerja, dan status aktif guru di kementerian.'
  },
  {
    id: 'verval-6',
    title: 'Verval Yayasan',
    url: 'https://vervalyayasan.data.kemdikbud.go.id',
    categoryId: 'verval',
    icon: 'Building',
    description: 'Sistem validasi legalitas badan hukum yayasan pengelola madrasah swasta.'
  },

  // Category: UJIAN
  {
    id: 'ujian-1',
    title: 'PDUM',
    url: 'https://pdum.kemenag.go.id',
    categoryId: 'ujian',
    icon: 'FileText',
    description: 'Pangkalan Data Ujian Madrasah untuk Asesmen Madrasah.'
  },
  {
    id: 'ujian-2',
    title: 'ANBK',
    url: 'https://anbk.kemdikbud.go.id',
    categoryId: 'ujian',
    icon: 'Laptop',
    description: 'Portal resmi pelaksanaan Asesmen Nasional Berbasis Komputer.',
    accounts: [
      { pengguna: 'Proktor Madrasah', username: 'anbk.cikembulan05', password: 'ProktorSakti2026' }
    ]
  },
  {
    id: 'ujian-3',
    title: 'Simulasi ANBK',
    url: 'https://anbk.kemdikbud.go.id/simulasi',
    categoryId: 'ujian',
    icon: 'HelpCircle',
    description: 'Akses gladi bersih dan latihan mandiri pengerjaan instrumen Asesmen Nasional.'
  },
  {
    id: 'ujian-4',
    title: 'Dashboard Sulingjar',
    url: 'https://dashboard-sulingjar.kemdikbud.go.id',
    categoryId: 'ujian',
    icon: 'LineChart',
    description: 'Pemantauan pengisian and ketercapaian nilai Survei Lingkungan Belajar.'
  },
  {
    id: 'ujian-5',
    title: 'Login Sulingjar',
    url: 'https://sulingjar.kemdikbud.go.id',
    categoryId: 'ujian',
    icon: 'ClipboardCheck',
    description: 'Akses khusus guru dan kepala madrasah untuk mengisi kuesioner Sulingjar.'
  },
  {
    id: 'ujian-6',
    title: 'TKA',
    url: 'https://tka.kemenag.go.id',
    categoryId: 'ujian',
    icon: 'Activity',
    description: 'Portal resmi pelaksanaan Asesmen/Tes Kemampuan Akademik.'
  },
  {
    id: 'ujian-7',
    title: 'Simulasi TKA',
    url: 'https://tka.kemenag.go.id/simulasi',
    categoryId: 'ujian',
    icon: 'HelpCircle',
    description: 'Halaman latihan mandiri untuk pengerjaan simulasi Tes Kemampuan Akademik.'
  },

  // Category: BOS
  {
    id: 'bos-1',
    title: 'EDM',
    url: 'https://edm.kemenag.go.id',
    categoryId: 'bos',
    icon: 'FileSpreadsheet',
    description: 'Aplikasi online instrumen Evaluasi Diri Madrasah.'
  },
  {
    id: 'bos-2',
    title: 'E-RKAM',
    url: 'https://erkam.kemenag.go.id',
    categoryId: 'bos',
    icon: 'Calculator',
    description: 'Sistem Rencana Kerja & Anggaran Madrasah berbasis elektronik terintegrasi.',
    accounts: [
      { pengguna: 'Bendahara Madrasah', username: 'bendahara.cikembulan@erkam.id', password: 'UangBOSCikembulan22' }
    ]
  },
  {
    id: 'bos-3',
    title: 'Portal BOS',
    url: 'https://bos.kemenag.go.id',
    categoryId: 'bos',
    icon: 'Wallet',
    description: 'Aplikasi pengelolaan dana Bantuan Operasional Sekolah Madrasah.'
  },
  {
    id: 'bos-4',
    title: 'PIP Madrasah',
    url: 'https://pipmadrasah.kemenag.go.id',
    categoryId: 'bos',
    icon: 'CreditCard',
    description: 'Sistem informasi Program Indonesia Pintar khusus untuk siswa madrasah.'
  },
  {
    id: 'bos-5',
    title: 'PIP Diknas',
    url: 'https://pip.kemdikbud.go.id',
    categoryId: 'bos',
    icon: 'Coins',
    description: 'Layanan informasi penerimaan dan penyaluran PIP dari Kemdikbud.'
  },
  {
    id: 'bos-6',
    title: 'SimSarpras',
    url: 'https://simsarpras.kemenag.go.id',
    categoryId: 'bos',
    icon: 'Home',
    description: 'Portal permohonan bantuan sarana prasarana madrasah.'
  },

  // Category: RAPOR
  {
    id: 'rapor-1',
    title: 'Rapor RDM',
    url: 'https://rdm.kemenag.go.id',
    categoryId: 'rapor',
    icon: 'BookOpen',
    description: 'Aplikasi Rapor Digital Madrasah terintegrasi untuk penilaian hasil belajar.',
    accounts: [
      { pengguna: 'Operator RDM', username: 'rdm.cikembulan.op', password: 'RdmCikembulan22' }
    ]
  },
  {
    id: 'rapor-2',
    title: 'Portal Ijazah',
    url: 'https://ijazah.kemenag.go.id',
    categoryId: 'rapor',
    icon: 'Award',
    description: 'Layanan verifikasi keabsahan ijazah alumni madrasah di seluruh Indonesia.'
  },
  {
    id: 'rapor-3',
    title: 'Manajemen Ijazah',
    url: 'https://ijazah.kemenag.go.id/manajemen',
    categoryId: 'rapor',
    icon: 'Briefcase',
    description: 'Sistem monitoring alokasi blanko ijazah dan penomoran seri nasional.'
  },

  // Category: PENGEMBANGAN DIRI
  {
    id: 'diri-1',
    title: 'Pintar Kemenag',
    url: 'https://pintar.kemenag.go.id',
    categoryId: 'diri',
    icon: 'Compass',
    description: 'Platform MOOC pelatihan online mandiri bersertifikat resmi Kementerian Agama.'
  },
  {
    id: 'diri-2',
    title: 'KSM',
    url: 'https://ksm.kemenag.go.id',
    categoryId: 'diri',
    icon: 'Target',
    description: 'Portal pendaftaran dan pengumuman hasil Kompetisi Sains Madrasah.'
  },
  {
    id: 'diri-3',
    title: 'OMI',
    url: 'https://omi.kemenag.go.id',
    categoryId: 'diri',
    icon: 'Globe',
    description: 'Sistem Olimpiade Madrasah Indonesia wadah kolaborasi bidang ilmiah.'
  },

  // Category: AKREDITASI
  {
    id: 'akreditasi-1',
    title: 'BAN PDM',
    url: 'https://ban-pdm.kemdikbud.go.id',
    categoryId: 'akreditasi',
    icon: 'ShieldCheck',
    description: 'Badan Akreditasi Nasional Pendidikan PAUD, Dasar, dan Menengah.'
  },
  {
    id: 'akreditasi-2',
    title: 'Sispena PDM',
    url: 'https://sispena-pdm.kemdikbud.go.id',
    categoryId: 'akreditasi',
    icon: 'CheckSquare',
    description: 'Aplikasi evaluasi penilaian akreditasi mandiri madrasah secara daring.'
  },
  {
    id: 'akreditasi-3',
    title: 'SiNaDita (Jatim)',
    url: 'https://sinadita.kemenag.go.id',
    categoryId: 'akreditasi',
    icon: 'Layers',
    description: 'Aplikasi pendampingan akreditasi internal Kemenag Kantor Wilayah Jawa Timur.'
  },

  // Category: HIBURAN
  {
    id: 'hiburan-1',
    title: 'KLTRA TV',
    url: 'https://kltra.tv',
    categoryId: 'hiburan',
    icon: 'Tv',
    description: 'Media penyiaran digital informasi seputar madrasah dan budaya keagamaan.'
  },
  {
    id: 'hiburan-2',
    title: 'Streaming TV',
    url: 'https://tv.kemenag.go.id',
    categoryId: 'hiburan',
    icon: 'Youtube',
    description: 'Siaran televisi langsung rilis pers resmi dan kegiatan kementerian.'
  },
  {
    id: 'hiburan-3',
    title: 'Online TV',
    url: 'https://onlinetv.kemenag.go.id',
    categoryId: 'hiburan',
    icon: 'Video',
    description: 'Portal video kreatif karya siswa dan guru madrasah se-Indonesia.'
  }
];
