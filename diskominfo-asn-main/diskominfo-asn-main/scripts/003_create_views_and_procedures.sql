-- Views and stored procedures for the Absensi Non-ASN system

-- View for attendance summary
CREATE VIEW v_attendance_summary AS
SELECT 
    p.id,
    p.nip,
    p.nama,
    p.unit_kerja,
    p.divisi,
    p.no_telepon,
    p.status,
    COUNT(a.id) as total_hadir,
    MAX(a.tanggal) as kehadiran_terakhir,
    AVG(a.jam_kerja) as rata_rata_jam_kerja
FROM pegawai p
LEFT JOIN absensi a ON p.id = a.pegawai_id 
    AND a.tanggal >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
WHERE p.status = 'active'
GROUP BY p.id, p.nip, p.nama, p.unit_kerja, p.divisi, p.no_telepon, p.status;

-- View for employees with long absence
CREATE VIEW v_long_absence AS
SELECT 
    p.id,
    p.nip,
    p.nama,
    p.unit_kerja,
    p.divisi,
    p.no_telepon,
    p.status,
    k.tanggal_mulai,
    k.jumlah_hari,
    k.alasan,
    k.status as absence_status,
    DATEDIFF(CURDATE(), k.tanggal_mulai) as hari_tidak_hadir_total
FROM pegawai p
INNER JOIN ketidakhadiran k ON p.id = k.pegawai_id
WHERE k.jumlah_hari >= 15 
    AND k.status IN ('active', 'resolved')
ORDER BY k.jumlah_hari DESC;

-- Stored procedure to update absence tracking
DELIMITER //
CREATE PROCEDURE UpdateAbsenceTracking()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE emp_id BIGINT;
    DECLARE last_attendance DATE;
    DECLARE absence_days INT;
    
    DECLARE emp_cursor CURSOR FOR 
        SELECT p.id, MAX(a.tanggal) as last_date
        FROM pegawai p
        LEFT JOIN absensi a ON p.id = a.pegawai_id
        WHERE p.status = 'active'
        GROUP BY p.id;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    OPEN emp_cursor;
    
    read_loop: LOOP
        FETCH emp_cursor INTO emp_id, last_attendance;
        IF done THEN
            LEAVE read_loop;
        END IF;
        
        -- Calculate days since last attendance
        IF last_attendance IS NULL THEN
            SET absence_days = 30; -- Assume 30 days if no attendance record
        ELSE
            SET absence_days = DATEDIFF(CURDATE(), last_attendance);
        END IF;
        
        -- If absent for 15+ days, insert or update absence record
        IF absence_days >= 15 THEN
            INSERT INTO ketidakhadiran (pegawai_id, tanggal_mulai, jumlah_hari, alasan, status)
            VALUES (emp_id, DATE_SUB(CURDATE(), INTERVAL absence_days DAY), absence_days, 'Tidak hadir berturut-turut tanpa keterangan', 'active')
            ON DUPLICATE KEY UPDATE 
                jumlah_hari = absence_days,
                updated_at = CURRENT_TIMESTAMP;
        END IF;
        
    END LOOP;
    
    CLOSE emp_cursor;
END //
DELIMITER ;

-- Function to calculate work hours
DELIMITER //
CREATE FUNCTION CalculateWorkHours(jam_masuk TIME, jam_keluar TIME) 
RETURNS DECIMAL(4,2)
READS SQL DATA
DETERMINISTIC
BEGIN
    DECLARE work_hours DECIMAL(4,2);
    
    IF jam_masuk IS NULL OR jam_keluar IS NULL THEN
        RETURN 0.00;
    END IF;
    
    SET work_hours = TIME_TO_SEC(TIMEDIFF(jam_keluar, jam_masuk)) / 3600;
    
    -- Subtract 1 hour for lunch break if work hours > 6
    IF work_hours > 6 THEN
        SET work_hours = work_hours - 1;
    END IF;
    
    RETURN work_hours;
END //
DELIMITER ;
