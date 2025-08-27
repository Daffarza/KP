-- Seed data for testing the Absensi Non-ASN system

-- Insert sample admin users
INSERT INTO admin_users (username, email, password, nama, role, status) VALUES
('admin', 'admin@absensi.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrator Kepegawaian', 'admin_kepegawaian', 'active'),
('superadmin', 'superadmin@absensi.local', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Super Administrator', 'super_admin', 'active');

-- Insert sample pegawai (employees)
INSERT INTO pegawai (nip, nama, unit_kerja, divisi, no_telepon, email, status, tanggal_masuk) VALUES
('NON001', 'Ahmad Wijaya', 'Bagian Teknis', 'IT Support', '081234567890', 'ahmad.wijaya@company.com', 'active', '2023-01-15'),
('NON002', 'Siti Nurhaliza', 'Bagian Umum', 'Administrasi', '081234567891', 'siti.nurhaliza@company.com', 'active', '2023-02-01'),
('NON003', 'Budi Santoso', 'Bagian Keamanan', 'Security', '081234567892', 'budi.santoso@company.com', 'active', '2023-01-20'),
('NON004', 'Maya Sari', 'Bagian Umum', 'Kebersihan', '081234567893', 'maya.sari@company.com', 'active', '2023-03-01'),
('NON005', 'Rudi Hartono', 'Bagian Teknis', 'IT Support', '081234567894', 'rudi.hartono@company.com', 'disabled', '2023-01-10'),
('NON006', 'Andi Prasetyo', 'Bagian Umum', 'Kebersihan', '081234567895', 'andi.prasetyo@company.com', 'active', '2022-12-01'),
('NON007', 'Dewi Sartika', 'Bagian Teknis', 'Maintenance', '081234567896', 'dewi.sartika@company.com', 'active', '2023-01-05'),
('NON008', 'Joko Widodo', 'Bagian Keamanan', 'Security', '081234567897', 'joko.widodo@company.com', 'active', '2022-11-15'),
('NON009', 'Sri Mulyani', 'Bagian Administrasi', 'Data Entry', '081234567898', 'sri.mulyani@company.com', 'active', '2023-02-15'),
('NON010', 'Bambang Sutrisno', 'Bagian Teknis', 'IT Support', '081234567899', 'bambang.sutrisno@company.com', 'disabled', '2022-10-01');

-- Insert sample attendance data for the last 30 days
INSERT INTO absensi (pegawai_id, tanggal, jam_masuk, jam_keluar, jam_kerja, perasaan, catatan) VALUES
-- Ahmad Wijaya (ID: 1) - Regular attendance
(1, '2024-01-20', '08:15:00', '17:30:00', 9.25, 'Baik', 'Menyelesaikan maintenance server'),
(1, '2024-01-19', '08:10:00', '17:25:00', 9.25, 'Sangat Baik', 'Update sistem aplikasi'),
(1, '2024-01-18', '08:05:00', '17:20:00', 9.25, 'Baik', 'Backup database rutin'),

-- Siti Nurhaliza (ID: 2) - Regular attendance
(2, '2024-01-20', '08:00:00', '17:00:00', 9.00, 'Sangat Baik', 'Menyelesaikan laporan bulanan'),
(2, '2024-01-19', '08:05:00', '17:05:00', 9.00, 'Baik', 'Input data pegawai baru'),
(2, '2024-01-18', '08:00:00', '17:00:00', 9.00, 'Baik', 'Koordinasi dengan divisi lain'),

-- Budi Santoso (ID: 3) - Regular attendance
(3, '2024-01-20', '07:45:00', '16:45:00', 9.00, 'Baik', 'Patroli rutin gedung'),
(3, '2024-01-19', '07:50:00', '16:50:00', 9.00, 'Baik', 'Pemeriksaan keamanan'),
(3, '2024-01-18', '07:45:00', '16:45:00', 9.00, 'Sangat Baik', 'Koordinasi dengan satpam'),

-- Maya Sari (ID: 4) - Regular attendance
(4, '2024-01-20', '06:30:00', '15:30:00', 9.00, 'Cukup', 'Pembersihan area kantor'),
(4, '2024-01-19', '06:35:00', '15:35:00', 9.00, 'Baik', 'Pembersihan toilet dan pantry'),
(4, '2024-01-18', '06:30:00', '15:30:00', 9.00, 'Baik', 'Pembersihan ruang meeting');

-- Insert absence tracking data for employees with 15+ consecutive days absent
INSERT INTO ketidakhadiran (pegawai_id, tanggal_mulai, tanggal_selesai, jumlah_hari, alasan, status) VALUES
(6, '2024-01-02', NULL, 18, 'Tidak ada kabar, tidak hadir tanpa keterangan', 'active'),
(7, '2023-12-30', NULL, 22, 'Tidak dapat dihubungi', 'active'),
(8, '2024-01-04', NULL, 16, 'Sakit berkepanjangan tanpa surat dokter', 'active'),
(9, '2023-12-27', NULL, 25, 'Pindah alamat tanpa memberitahu', 'active'),
(10, '2024-01-03', '2024-01-22', 19, 'Tidak hadir berturut-turut, sudah dinonaktifkan', 'disabled');

-- Insert sample export logs
INSERT INTO export_logs (admin_user_id, jenis_data, format_export, filter_data, jumlah_record, status) VALUES
(1, 'attendance', 'excel', '{"unit_kerja": "Bagian Teknis", "tanggal_mulai": "2024-01-01", "tanggal_selesai": "2024-01-20"}', 15, 'success'),
(1, 'absence', 'pdf', '{"status": "active"}', 4, 'success'),
(1, 'attendance', 'clipboard', '{"tanggal": "2024-01-20"}', 8, 'success'),
(2, 'attendance', 'excel', '{"unit_kerja": "Semua Unit", "tanggal_mulai": "2024-01-01", "tanggal_selesai": "2024-01-31"}', 45, 'success');
