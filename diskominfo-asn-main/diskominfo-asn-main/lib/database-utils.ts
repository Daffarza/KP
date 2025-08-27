// Database utility functions and helpers

import type { Absensi, Ketidakhadiran } from "./database-types"

export const formatDate = (date: string | Date): string => {
  const d = new Date(date)
  return d.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
}

export const formatTime = (time: string): string => {
  return time.substring(0, 5) // Remove seconds from HH:MM:SS
}

export const calculateWorkHours = (jamMasuk?: string, jamKeluar?: string): string => {
  if (!jamMasuk || !jamKeluar) return "0h 0m"

  const masuk = new Date(`2000-01-01 ${jamMasuk}`)
  const keluar = new Date(`2000-01-01 ${jamKeluar}`)

  let diffMs = keluar.getTime() - masuk.getTime()

  // Subtract 1 hour for lunch break if work time > 6 hours
  if (diffMs > 6 * 60 * 60 * 1000) {
    diffMs -= 60 * 60 * 1000
  }

  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

  return `${hours}h ${minutes}m`
}

export const getAbsenceDuration = (startDate: string, endDate?: string): number => {
  const start = new Date(startDate)
  const end = endDate ? new Date(endDate) : new Date()

  const diffTime = Math.abs(end.getTime() - start.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "active":
      return "default"
    case "disabled":
      return "destructive"
    case "suspended":
      return "secondary"
    default:
      return "outline"
  }
}

export const getFeelingsBadgeVariant = (feeling: string) => {
  switch (feeling) {
    case "Sangat Baik":
      return "default"
    case "Baik":
      return "secondary"
    case "Cukup":
      return "outline"
    case "Kurang":
      return "destructive"
    default:
      return "outline"
  }
}

export const validateNIP = (nip: string): boolean => {
  // NIP should be alphanumeric and 6-20 characters
  const nipRegex = /^[A-Z0-9]{6,20}$/
  return nipRegex.test(nip)
}

export const validatePhoneNumber = (phone: string): boolean => {
  // Indonesian phone number format
  const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/
  return phoneRegex.test(phone.replace(/\s/g, ""))
}

export const generateNIP = (unitKerja: string, sequence: number): string => {
  const unitCode = unitKerja.substring(0, 3).toUpperCase()
  const year = new Date().getFullYear().toString().substring(2)
  const seqStr = sequence.toString().padStart(3, "0")

  return `NON${unitCode}${year}${seqStr}`
}

// Data transformation helpers
export const transformAbsensiForExport = (data: Absensi[]) => {
  return data.map((item, index) => ({
    No: index + 1,
    NIP: item.pegawai?.nip || "",
    Nama: item.pegawai?.nama || "",
    "Unit Kerja": item.pegawai?.unit_kerja || "",
    Divisi: item.pegawai?.divisi || "",
    Tanggal: formatDate(item.tanggal),
    "Jam Masuk": item.jam_masuk ? formatTime(item.jam_masuk) : "-",
    "Jam Keluar": item.jam_keluar ? formatTime(item.jam_keluar) : "-",
    "Jam Kerja": calculateWorkHours(item.jam_masuk, item.jam_keluar),
    Perasaan: item.perasaan || "-",
    Catatan: item.catatan || "-",
  }))
}

export const transformKetidakhadiranForExport = (data: Ketidakhadiran[]) => {
  return data.map((item, index) => ({
    No: index + 1,
    NIP: item.pegawai?.nip || "",
    Nama: item.pegawai?.nama || "",
    "Unit Kerja": item.pegawai?.unit_kerja || "",
    Divisi: item.pegawai?.divisi || "",
    "No. Telepon": item.pegawai?.no_telepon || "",
    "Tanggal Mulai": formatDate(item.tanggal_mulai),
    "Jumlah Hari": item.jumlah_hari,
    Alasan: item.alasan || "-",
    Status: item.status,
    Tindakan: item.tindakan_diambil || "-",
  }))
}
