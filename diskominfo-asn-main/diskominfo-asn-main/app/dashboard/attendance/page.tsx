"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Download, FileSpreadsheet, FileText, Copy } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { exportToExcel, exportToPDF, copyToClipboard, formatDataForExport } from "@/lib/export-utils"

// Mock data for demonstration
const mockAttendanceData = [
  {
    id: 1,
    name: "Ahmad Wijaya",
    division: "IT Support",
    entryTime: "08:15",
    exitTime: "17:30",
    workHours: "9h 15m",
    feelings: "Baik",
    notes: "Menyelesaikan maintenance server",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    division: "Administrasi",
    entryTime: "08:00",
    exitTime: "17:00",
    workHours: "9h 00m",
    feelings: "Sangat Baik",
    notes: "Menyelesaikan laporan bulanan",
  },
  {
    id: 3,
    name: "Budi Santoso",
    division: "Keamanan",
    entryTime: "07:45",
    exitTime: "16:45",
    workHours: "9h 00m",
    feelings: "Baik",
    notes: "Patroli rutin gedung",
  },
  {
    id: 4,
    name: "Maya Sari",
    division: "Kebersihan",
    entryTime: "06:30",
    exitTime: "15:30",
    workHours: "9h 00m",
    feelings: "Cukup",
    notes: "Pembersihan area kantor",
  },
  {
    id: 5,
    name: "Rudi Hartono",
    division: "IT Support",
    entryTime: "08:30",
    exitTime: "17:45",
    workHours: "9h 15m",
    feelings: "Baik",
    notes: "Update sistem aplikasi",
  },
]

const unitKerjaOptions = [
  "Semua Unit",
  "Bagian Umum",
  "Bagian Keuangan",
  "Bagian Kepegawaian",
  "Bagian Perencanaan",
  "Bagian Teknis",
]

export default function AttendancePage() {
  const [unitKerja, setUnitKerja] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [filteredData, setFilteredData] = useState(mockAttendanceData)
  const [isLoading, setIsLoading] = useState(false)

  const handleFilter = async () => {
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      // In real implementation, this would filter based on actual criteria
      setFilteredData(mockAttendanceData)
      setIsLoading(false)
    }, 1000)
  }

  const handleReset = () => {
    setUnitKerja("")
    setStartDate("")
    setEndDate("")
    setFilteredData(mockAttendanceData)
  }

  const getFeelingsBadge = (feeling: string) => {
    const variants = {
      "Sangat Baik": "default",
      Baik: "secondary",
      Cukup: "outline",
      Kurang: "destructive",
    } as const

    return variants[feeling as keyof typeof variants] || "outline"
  }

  const handleExport = async (format: string) => {
    const formattedData = formatDataForExport(filteredData, "attendance")
    const exportData = {
      dataTypes: ["attendance"],
      format,
      dateRange: { start: startDate, end: endDate },
      unitKerja,
      timestamp: new Date().toISOString(),
    }

    try {
      switch (format) {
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
    } catch (error) {
      alert("Export gagal. Silakan coba lagi.")
    }
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Absensi Non-ASN</h1>
            <p className="text-muted-foreground mt-2">Kelola dan filter data absensi pegawai non-ASN</p>
          </div>

          {/* Filter Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Data Absensi
              </CardTitle>
              <CardDescription>Pilih unit kerja dan periode untuk menampilkan data absensi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="unit-kerja">Unit Kerja</Label>
                  <Select value={unitKerja} onValueChange={setUnitKerja}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih unit kerja" />
                    </SelectTrigger>
                    <SelectContent>
                      {unitKerjaOptions.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="start-date">Tanggal Mulai</Label>
                  <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="end-date">Tanggal Selesai</Label>
                  <Input id="end-date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>

                <div className="space-y-2">
                  <Label className="invisible">Actions</Label>
                  <div className="flex gap-2">
                    <Button onClick={handleFilter} disabled={isLoading} className="flex-1">
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Memuat...
                        </>
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Filter
                        </>
                      )}
                    </Button>
                    <Button variant="outline" onClick={handleReset}>
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Data Absensi Pegawai</CardTitle>
                  <CardDescription>Menampilkan {filteredData.length} data absensi pegawai non-ASN</CardDescription>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleExport("excel")}>
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                      Export ke Excel
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExport("pdf")}>
                      <FileText className="h-4 w-4 mr-2" />
                      Export ke PDF
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExport("clipboard")}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy ke Clipboard
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">No</TableHead>
                      <TableHead>Nama</TableHead>
                      <TableHead>Divisi</TableHead>
                      <TableHead>Jam Masuk</TableHead>
                      <TableHead>Jam Keluar</TableHead>
                      <TableHead>Jam Kerja</TableHead>
                      <TableHead>Perasaan</TableHead>
                      <TableHead>Catatan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.length > 0 ? (
                      filteredData.map((employee, index) => (
                        <TableRow key={employee.id}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell className="font-medium">{employee.name}</TableCell>
                          <TableCell>{employee.division}</TableCell>
                          <TableCell>{employee.entryTime}</TableCell>
                          <TableCell>{employee.exitTime}</TableCell>
                          <TableCell>{employee.workHours}</TableCell>
                          <TableCell>
                            <Badge variant={getFeelingsBadge(employee.feelings)}>{employee.feelings}</Badge>
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate" title={employee.notes}>
                            {employee.notes}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          Tidak ada data absensi yang ditemukan
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
