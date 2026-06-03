-- SQL Dump File
-- Madrasah Link Hub Database Backup
-- Target: localhost / phpMyAdmin / XAMPP MySQL

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mlh`
--
CREATE DATABASE IF NOT EXISTS `mlh` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `mlh`;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE IF NOT EXISTS `categories` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `emoji` varchar(10) NOT NULL,
  `color` varchar(20) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `emoji`, `color`) VALUES
('emis', 'EMIS', '🏫', '#6366f1'),
('verval', 'VERVAL', '✅', '#00a389'),
('ujian', 'UJIAN', '📄', '#4b5563'),
('bos', 'BOS & BANTUAN', '💰', '#b45309'),
('rapor', 'RAPOR & IJAZAH', '📊', '#a21caf'),
('diri', 'PENGEMBANGAN DIRI', '⭐', '#ea580c'),
('akreditasi', 'AKREDITASI', '🏅', '#d97706'),
('hiburan', 'HIBURAN', '📺', '#7c2d12');

-- --------------------------------------------------------

--
-- Table structure for table `links`
--

CREATE TABLE IF NOT EXISTS `links` (
  `id` varchar(50) NOT NULL,
  `title` varchar(100) NOT NULL,
  `url` varchar(255) NOT NULL,
  `categoryId` varchar(50) NOT NULL,
  `icon` varchar(50) NOT NULL DEFAULT 'Link',
  `logoUrl` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `accounts` json DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `categoryId` (`categoryId`),
  CONSTRAINT `links_ibfk_1` FOREIGN KEY (`categoryId`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `links`
--

INSERT INTO `links` (`id`, `title`, `url`, `categoryId`, `icon`, `logoUrl`, `description`, `accounts`) VALUES
('emis-1', 'EMIS 4.0', 'https://emis.kemenag.go.id', 'emis', 'Database', NULL, 'Sistem pendataan pokok pendidikan Islam di lingkungan Kementerian Agama.', '[{\"pengguna\": \"Operator Lembaga\", \"username\": \"mi.cikembulan.op@kemenag.go.id\", \"password\": \"OpMadrasah2026\"}, {\"pengguna\": \"Kepala Madrasah\", \"username\": \"mi.cikembulan.kamad@kemenag.go.id\", \"password\": \"KamadCikembulan2026\"}]'),
('emis-2', 'SIMPATIKA', 'https://simpatika.kemenag.go.id', 'emis', 'Users', NULL, 'Pusat layanan informasi pendidik dan tenaga kependidikan madrasah Kemenag.', '[{\"pengguna\": \"Operator SIMPATIKA\", \"username\": \"operator.cikembulan@gmail.com\", \"password\": \"SimpatikaOp2026\"}]'),
('emis-3', '• Login Admin', 'https://emis.kemenag.go.id/login', 'emis', 'Lock', NULL, 'Gerbang masuk khusus administrator lembaga untuk mengelola data kelembagaan.', NULL),
('emis-4', '• Login PTK', 'https://simpatika.kemenag.go.id/madrasah/home', 'emis', 'User', NULL, 'Akses portofolio digital mandiri bagi Guru dan Tenaga Kependidikan.', NULL),
('emis-5', 'EMIS GTK (New)', 'https://emis.kemenag.go.id/gtk', 'emis', 'GraduationCap', NULL, 'Layanan terpadu sinkronisasi data guru dan tenaga kependidikan madrasah.', NULL),
('verval-1', 'SDM Pusdatin', 'https://sdm.data.kemdikbud.go.id', 'verval', 'Server', NULL, 'Pengelolaan data keanggotaan institusi dan hak akses sistem Pusdatin.', NULL),
('verval-2', 'PD Data', 'https://pd.data.kemdikbud.go.id', 'verval', 'FolderGit', NULL, 'Pangkalan data utama sinkronisasi dan verifikasi profil peserta didik nasional.', NULL),
('verval-3', 'Cek NISN', 'https://nisn.data.kemdikbud.go.id', 'verval', 'Search', NULL, 'Layanan publik pencarian dan validasi Nomor Induk Siswa Nasional.', NULL),
('verval-4', 'Verval PD', 'https://vervalpd.data.kemdikbud.go.id', 'verval', 'FileCheck', NULL, 'Sistem verifikasi, validasi, dan perbaikan data identitas peserta didik.', NULL),
('verval-5', 'Verval PTK', 'https://vervalptk.data.kemdikbud.go.id', 'verval', 'CheckCircle', NULL, 'Validasi data NUPTK, beban kerja, dan status aktif guru di kementerian.', NULL),
('verval-6', 'Verval Yayasan', 'https://vervalyayasan.data.kemdikbud.go.id', 'verval', 'Building', NULL, 'Sistem validasi legalitas badan hukum yayasan pengelola madrasah swasta.', NULL),
('ujian-1', 'PDUM', 'https://pdum.kemenag.go.id', 'ujian', 'FileText', NULL, 'Pangkalan Data Ujian Madrasah untuk Asesmen Madrasah.', NULL),
('ujian-2', 'ANBK', 'https://anbk.kemdikbud.go.id', 'ujian', 'Laptop', NULL, 'Portal resmi pelaksanaan Asesmen Nasional Berbasis Komputer.', '[{\"pengguna\": \"Proktor Madrasah\", \"username\": \"anbk.cikembulan05\", \"password\": \"ProktorSakti2026\"}]'),
('ujian-3', 'Simulasi ANBK', 'https://anbk.kemdikbud.go.id/simulasi', 'ujian', 'HelpCircle', NULL, 'Akses gladi bersih dan latihan mandiri pengerjaan instrumen Asesmen Nasional.', NULL),
('ujian-4', 'Dashboard Sulingjar', 'https://dashboard-sulingjar.kemdikbud.go.id', 'ujian', 'LineChart', NULL, 'Pemantauan pengisian and ketercapaian nilai Survei Lingkungan Belajar.', NULL),
('ujian-5', 'Login Sulingjar', 'https://sulingjar.kemdikbud.go.id', 'ujian', 'ClipboardCheck', NULL, 'Akses khusus guru dan kepala madrasah untuk mengisi kuesioner Sulingjar.', NULL),
('ujian-6', 'TKA', 'https://tka.kemenag.go.id', 'ujian', 'Activity', NULL, 'Portal resmi pelaksanaan Asesmen/Tes Kemampuan Akademik.', NULL),
('ujian-7', 'Simulasi TKA', 'https://tka.kemenag.go.id/simulasi', 'ujian', 'HelpCircle', NULL, 'Halaman latihan mandiri untuk pengerjaan simulasi Tes Kemampuan Akademik.', NULL),
('bos-1', 'EDM', 'https://edm.kemenag.go.id', 'bos', 'FileSpreadsheet', NULL, 'Aplikasi online instrumen Evaluasi Diri Madrasah.', NULL),
('bos-2', 'E-RKAM', 'https://erkam.kemenag.go.id', 'bos', 'Calculator', NULL, 'Sistem Rencana Kerja & Anggaran Madrasah berbasis elektronik terintegrasi.', '[{\"pengguna\": \"Bendahara Madrasah\", \"username\": \"bendahara.cikembulan@erkam.id\", \"password\": \"UangBOSCikembulan22\"}]'),
('bos-3', 'Portal BOS', 'https://bos.kemenag.go.id', 'bos', 'Wallet', NULL, 'Aplikasi pengelolaan dana Bantuan Operasional Sekolah Madrasah.', NULL),
('bos-4', 'PIP Madrasah', 'https://pipmadrasah.kemenag.go.id', 'bos', 'CreditCard', NULL, 'Sistem informasi Program Indonesia Pintar khusus untuk siswa madrasah.', NULL),
('bos-5', 'PIP Diknas', 'https://pip.kemdikbud.go.id', 'bos', 'Coins', NULL, 'Layanan informasi penerimaan dan penyaluran PIP dari Kemdikbud.', NULL),
('bos-6', 'SimSarpras', 'https://simsarpras.kemenag.go.id', 'bos', 'Home', NULL, 'Portal permohonan bantuan sarana prasarana madrasah.', NULL),
('rapor-1', 'Rapor RDM', 'https://rdm.kemenag.go.id', 'rapor', 'BookOpen', NULL, 'Aplikasi Rapor Digital Madrasah terintegrasi untuk penilaian hasil belajar.', '[{\"pengguna\": \"Operator RDM\", \"username\": \"rdm.cikembulan.op\", \"password\": \"RdmCikembulan22\"}]'),
('rapor-2', 'Portal Ijazah', 'https://ijazah.kemenag.go.id', 'rapor', 'Award', NULL, 'Layanan verifikasi keabsahan ijazah alumni madrasah di seluruh Indonesia.', NULL),
('rapor-3', 'Manajemen Ijazah', 'https://ijazah.kemenag.go.id/manajemen', 'rapor', 'Briefcase', NULL, 'Sistem monitoring alokasi blanko ijazah dan penomoran seri nasional.', NULL),
('diri-1', 'Pintar Kemenag', 'https://pintar.kemenag.go.id', 'diri', 'Compass', NULL, 'Platform MOOC pelatihan online mandiri bersertifikat resmi Kementerian Agama.', NULL),
('diri-2', 'KSM', 'https://ksm.kemenag.go.id', 'diri', 'Target', NULL, 'Portal pendaftaran dan pengumuman hasil Kompetisi Sains Madrasah.', NULL),
('diri-3', 'OMI', 'https://omi.kemenag.go.id', 'diri', 'Globe', NULL, 'Sistem Olimpiade Madrasah Indonesia wadah kolaborasi bidang ilmiah.', NULL),
('akreditasi-1', 'BAN PDM', 'https://ban-pdm.kemdikbud.go.id', 'akreditasi', 'ShieldCheck', NULL, 'Badan Akreditasi Nasional Pendidikan PAUD, Dasar, dan Menengah.', NULL),
('akreditasi-2', 'Sispena PDM', 'https://sispena-pdm.kemdikbud.go.id', 'akreditasi', 'CheckSquare', NULL, 'Aplikasi evaluasi penilaian akreditasi mandiri madrasah secara daring.', NULL),
('akreditasi-3', 'SiNaDita (Jatim)', 'https://sinadita.kemenag.go.id', 'akreditasi', 'Layers', NULL, 'Aplikasi pendampingan akreditasi internal Kemenag Kantor Wilayah Jawa Timur.', NULL),
('hiburan-1', 'KLTRA TV', 'https://kltra.tv', 'hiburan', 'Tv', NULL, 'Media penyiaran digital informasi seputar madrasah dan budaya keagamaan.', NULL),
('hiburan-2', 'Streaming TV', 'https://tv.kemenag.go.id', 'hiburan', 'Youtube', NULL, 'Siaran televisi langsung rilis pers resmi dan kegiatan kementerian.', NULL),
('hiburan-3', 'Online TV', 'https://onlinetv.kemenag.go.id', 'hiburan', 'Video', NULL, 'Portal video kreatif karya siswa dan guru madrasah se-Indonesia.', NULL);

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
