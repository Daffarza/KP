-- Database schema for Absensi Non-ASN system
-- This script creates the necessary tables for the Laravel backend

-- Create pegawai (employees) table
CREATE TABLE pegawai (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nip VARCHAR(50) UNIQUE NOT NULL COMMENT 'Nomor Induk Pegawai',
    nama VARCHAR(255) NOT NULL COMMENT 'Nama lengkap pegawai',
    unit_kerja VARCHAR(255) NOT NULL COMMENT 'Unit kerja pegawai',
    divisi VARCHAR(255) NOT NULL COMMENT 'Divisi pegawai',
    no_telepon VARCHAR(20) COMMENT 'Nomor telepon pegawai',
    email VARCHAR(255) UNIQUE COMMENT 'Email pegawai',
    status ENUM('active', 'disabled', 'suspended') DEFAULT 'active' COMMENT 'Status pegawai',
    tanggal_masuk DATE COMMENT 'Tanggal mulai bekerja',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_unit_kerja (unit_kerja),
    INDEX idx_divisi (divisi),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabel data pegawai non-ASN';

-- Create absensi (attendance) table
CREATE TABLE absensi (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pegawai_id BIGINT UNSIGNED NOT NULL,
    tanggal DATE NOT NULL COMMENT 'Tanggal absensi',
    jam_masuk TIME COMMENT 'Jam masuk kerja',
    jam_keluar TIME COMMENT 'Jam keluar kerja',
    jam_kerja DECIMAL(4,2) COMMENT 'Total jam kerja dalam desimal',
    perasaan ENUM('Sangat Baik', 'Baik', 'Cukup', 'Kurang') COMMENT 'Perasaan pegawai',
    catatan TEXT COMMENT 'Catatan tambahan',
    lokasi_masuk VARCHAR(255) COMMENT 'Lokasi saat absen masuk',
    lokasi_keluar VARCHAR(255) COMMENT 'Lokasi saat absen keluar',
    ip_address VARCHAR(45) COMMENT 'IP address saat absen',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (pegawai_id) REFERENCES pegawai(id) ON DELETE CASCADE,
    UNIQUE KEY unique_pegawai_tanggal (pegawai_id, tanggal),
    INDEX idx_tanggal (tanggal),
    INDEX idx_pegawai_tanggal (pegawai_id, tanggal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabel data absensi harian';

-- Create ketidakhadiran (absence tracking) table
CREATE TABLE ketidakhadiran (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pegawai_id BIGINT UNSIGNED NOT NULL,
    tanggal_mulai DATE NOT NULL COMMENT 'Tanggal mulai tidak hadir',
    tanggal_selesai DATE COMMENT 'Tanggal selesai tidak hadir (NULL jika masih berlanjut)',
    jumlah_hari INT NOT NULL DEFAULT 1 COMMENT 'Jumlah hari berturut-turut tidak hadir',
    alasan TEXT COMMENT 'Alasan tidak hadir',
    status ENUM('active', 'resolved', 'disabled') DEFAULT 'active' COMMENT 'Status ketidakhadiran',
    tindakan_diambil TEXT COMMENT 'Tindakan yang telah diambil',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (pegawai_id) REFERENCES pegawai(id) ON DELETE CASCADE,
    INDEX idx_pegawai_status (pegawai_id, status),
    INDEX idx_tanggal_mulai (tanggal_mulai),
    INDEX idx_jumlah_hari (jumlah_hari)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabel tracking ketidakhadiran pegawai';

-- Create admin users table
CREATE TABLE admin_users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    role ENUM('admin_kepegawaian', 'super_admin') DEFAULT 'admin_kepegawaian',
    status ENUM('active', 'inactive') DEFAULT 'active',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_username (username),
    INDEX idx_role (role),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Tabel admin pengguna sistem';

-- Create export logs table
CREATE TABLE export_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    admin_user_id BIGINT UNSIGNED NOT NULL,
    jenis_data VARCHAR(100) NOT NULL COMMENT 'Jenis data yang di-export',
    format_export VARCHAR(50) NOT NULL COMMENT 'Format export (excel, pdf, clipboard)',
    filter_data JSON COMMENT 'Filter yang digunakan saat export',
    jumlah_record INT NOT NULL DEFAULT 0 COMMENT 'Jumlah record yang di-export',
    ukuran_file BIGINT COMMENT 'Ukuran file dalam bytes',
    status ENUM('success', 'failed') DEFAULT 'success',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (admin_user_id) REFERENCES admin_users(id) ON DELETE CASCADE,
    INDEX idx_admin_tanggal (admin_user_id, created_at),
    INDEX idx_jenis_data (jenis_data),
    INDEX idx_format (format_export)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Log aktivitas export data';
