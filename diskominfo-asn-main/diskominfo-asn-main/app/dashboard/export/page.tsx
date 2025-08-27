"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { FileText, Download, Copy, FileSpreadsheet, Calendar, UserX } from "lucide-react"
import { exportToExcel, exportToPDF, copyToClipboard } from "@/lib/export-utils"

const exportOptions = [
  {
    id: "attendance",
    label: "Data Absensi",
    description: "Export data kehadiran pegawai non-ASN",
    icon: Calendar,
  },
  {
    id: "absence",
    label: "Data Ketidakhadiran",
    description: "Export data pegawai yang tidak hadir 15+ hari",
    icon: UserX,
  },
]

const formatOptions = [
  { value: "excel", label: "Excel (.xlsx)", icon: FileSpreadsheet },
  { value: "pdf", label: "PDF (.pdf)", icon: FileText },
  { value: "clipboard", label: "Copy to Clipboard", icon: Copy },
]

export default function ExportPage() {
  const [selectedData, setSelectedData] = useState<string[]>([])
  const [selectedFormat, setSelectedFormat] = useState("excel") // Updated default value to "excel"
  const [dateRange, setDateRange] = useState({ start: "", end: "" })
  const [unitKerja, setUnitKerja] = useState("")
  const [isExporting, setIsExporting] = useState(false)

  const handleDataTypeChange = (dataType: string, checked: boolean) => {
    if (checked) {
      setSelectedData([...selectedData, dataType])
    } else {
      setSelectedData(selectedData.filter((item) => item !== dataType))
    }
  }

  const handleExport = async () => {
    if (selectedData.length === 0 || !selectedFormat) {
      alert("Pilih jenis data dan format export terlebih dahulu")
      return
    }

    setIsExporting(true)

    try {
      // Simulate export process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const exportData = {
        dataTypes: selectedData,
        format: selectedFormat,
        dateRange,
        unitKerja,
        timestamp: new Date().toISOString(),
      }

      switch (selectedFormat) {
        case "excel":
          await exportToExcel(exportData)
          break
        case "pdf":
          await exportToPDF(exportData)
          break
        case "clipboard":
          await copyToClipboard(exportData)
          break
      }

      alert("Export berhasil!")
    } catch (error) {
      alert("Export gagal. Silakan coba lagi.")
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Export Data</h1>
            <p className="text-muted-foreground mt-2">Export data absensi ke berbagai format</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Export Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Konfigurasi Export</CardTitle>
                <CardDescription>Pilih jenis data dan format yang ingin di-export</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Data Type Selection */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Jenis Data</Label>
                  {exportOptions.map((option) => (
                    <div key={option.id} className="flex items-start space-x-3">
                      <Checkbox
                        id={option.id}
                        checked={selectedData.includes(option.id)}
                        onCheckedChange={(checked) => handleDataTypeChange(option.id, checked as boolean)}
                      />
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor={option.id}
                          className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          <option.icon className="h-4 w-4" />
                          {option.label}
                        </label>
                        <p className="text-xs text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Format Selection */}
                <div className="space-y-2">
                  <Label htmlFor="format">Format Export</Label>
                  <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih format export" />
                    </SelectTrigger>
                    <SelectContent>
                      {formatOptions.map((format) => (
                        <SelectItem key={format.value} value={format.value}>
                          <div className="flex items-center gap-2">
                            <format.icon className="h-4 w-4" />
                            {format.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Tanggal Mulai</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">Tanggal Selesai</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    />
                  </div>
                </div>

                {/* Unit Kerja Filter */}
                <div className="space-y-2">
                  <Label htmlFor="unit-kerja">Unit Kerja (Opsional)</Label>
                  <Select value={unitKerja} onValueChange={setUnitKerja}>
                    <SelectTrigger>
                      <SelectValue placeholder="Semua unit kerja" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Semua Unit</SelectItem>
                      <SelectItem value="bagian-umum">Bagian Umum</SelectItem>
                      <SelectItem value="bagian-keuangan">Bagian Keuangan</SelectItem>
                      <SelectItem value="bagian-kepegawaian">Bagian Kepegawaian</SelectItem>
                      <SelectItem value="bagian-teknis">Bagian Teknis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Export Button */}
                <Button
                  onClick={handleExport}
                  disabled={isExporting || selectedData.length === 0 || !selectedFormat}
                  className="w-full"
                >
                  {isExporting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Mengexport...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Export History & Quick Actions */}
            <div className="space-y-6">
              {/* Quick Export Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Export</CardTitle>
                  <CardDescription>Export data dengan konfigurasi yang sudah ditentukan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Export Absensi Bulan Ini (Excel)
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Export Laporan Ketidakhadiran (PDF)
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Data Hari Ini
                  </Button>
                </CardContent>
              </Card>

              {/* Export Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistik Export</CardTitle>
                  <CardDescription>Ringkasan aktivitas export bulan ini</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Export</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Format Excel</span>
                      <span className="font-medium">15</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Format PDF</span>
                      <span className="font-medium">7</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Copy to Clipboard</span>
                      <span className="font-medium">2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
