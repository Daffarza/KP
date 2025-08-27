// Export utility functions for handling data export

export interface ExportData {
  dataTypes: string[]
  format: string
  dateRange: { start: string; end: string }
  unitKerja: string
  timestamp: string
}

export const exportToExcel = async (data: ExportData): Promise<void> => {
  // In a real implementation, this would use a library like xlsx or exceljs
  console.log("Exporting to Excel:", data)

  // Simulate file download
  const blob = new Blob(["Excel data would be here"], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `absensi-export-${new Date().toISOString().split("T")[0]}.xlsx`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export const exportToPDF = async (data: ExportData): Promise<void> => {
  // In a real implementation, this would use a library like jsPDF or puppeteer
  console.log("Exporting to PDF:", data)

  // Simulate file download
  const blob = new Blob(["PDF data would be here"], { type: "application/pdf" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `absensi-report-${new Date().toISOString().split("T")[0]}.pdf`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export const copyToClipboard = async (data: ExportData): Promise<void> => {
  // In a real implementation, this would format the data as CSV or tab-separated values
  const textData = `Export Data - ${new Date().toLocaleDateString("id-ID")}
Data Types: ${data.dataTypes.join(", ")}
Date Range: ${data.dateRange.start} to ${data.dateRange.end}
Unit Kerja: ${data.unitKerja || "Semua"}
Timestamp: ${data.timestamp}`

  try {
    await navigator.clipboard.writeText(textData)
    console.log("Data copied to clipboard:", data)
  } catch (err) {
    console.error("Failed to copy to clipboard:", err)
    // Fallback for older browsers
    const textArea = document.createElement("textarea")
    textArea.value = textData
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand("copy")
    document.body.removeChild(textArea)
  }
}

// Helper function to format data for export
export const formatDataForExport = (rawData: any[], type: string) => {
  switch (type) {
    case "attendance":
      return rawData.map((item, index) => ({
        No: index + 1,
        Nama: item.name,
        Divisi: item.division,
        "Jam Masuk": item.entryTime,
        "Jam Keluar": item.exitTime,
        "Jam Kerja": item.workHours,
        Perasaan: item.feelings,
        Catatan: item.notes,
      }))
    case "absence":
      return rawData.map((item, index) => ({
        No: index + 1,
        Nama: item.name,
        "Unit Kerja": item.unit,
        Divisi: item.division,
        "No. Telepon": item.phoneNumber,
        "Hari Tidak Hadir": item.consecutiveDays,
        "Kehadiran Terakhir": item.lastAttendance,
        Status: item.status,
      }))
    default:
      return rawData
  }
}
