// TypeScript types for database entities

export interface Pegawai {
  id: number
  nip: string
  nama: string
  unit_kerja: string
  divisi: string
  no_telepon?: string
  email?: string
  status: "active" | "disabled" | "suspended"
  tanggal_masuk?: string
  created_at: string
  updated_at: string
}

export interface Absensi {
  id: number
  pegawai_id: number
  tanggal: string
  jam_masuk?: string
  jam_keluar?: string
  jam_kerja?: number
  perasaan?: "Sangat Baik" | "Baik" | "Cukup" | "Kurang"
  catatan?: string
  lokasi_masuk?: string
  lokasi_keluar?: string
  ip_address?: string
  created_at: string
  updated_at: string
  pegawai?: Pegawai
}

export interface Ketidakhadiran {
  id: number
  pegawai_id: number
  tanggal_mulai: string
  tanggal_selesai?: string
  jumlah_hari: number
  alasan?: string
  status: "active" | "resolved" | "disabled"
  tindakan_diambil?: string
  created_at: string
  updated_at: string
  pegawai?: Pegawai
}

export interface AdminUser {
  id: number
  username: string
  email: string
  nama: string
  role: "admin_kepegawaian" | "super_admin"
  status: "active" | "inactive"
  last_login?: string
  created_at: string
  updated_at: string
}

export interface ExportLog {
  id: number
  admin_user_id: number
  jenis_data: string
  format_export: string
  filter_data?: Record<string, any>
  jumlah_record: number
  ukuran_file?: number
  status: "success" | "failed"
  created_at: string
  admin_user?: AdminUser
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

// Filter types
export interface AttendanceFilter {
  unit_kerja?: string
  tanggal_mulai?: string
  tanggal_selesai?: string
  pegawai_id?: number
  page?: number
  per_page?: number
}

export interface AbsenceFilter {
  status?: "active" | "resolved" | "disabled"
  min_days?: number
  unit_kerja?: string
  page?: number
  per_page?: number
}
