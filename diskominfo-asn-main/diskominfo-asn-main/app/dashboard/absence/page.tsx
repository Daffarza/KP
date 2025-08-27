"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, UserX, Phone, Building2 } from "lucide-react"
import { ConfirmationDialog } from "@/components/confirmation-dialog"

// Mock data for employees absent 15+ consecutive days
const mockAbsentEmployees = [
  {
    id: 1,
    name: "Andi Prasetyo",
    unit: "Bagian Umum",
    division: "Kebersihan",
    phoneNumber: "081234567890",
    consecutiveDays: 18,
    lastAttendance: "2024-01-05",
    status: "active",
  },
  {
    id: 2,
    name: "Dewi Sartika",
    unit: "Bagian Teknis",
    division: "Maintenance",
    phoneNumber: "081234567891",
    consecutiveDays: 22,
    lastAttendance: "2024-01-01",
    status: "active",
  },
  {
    id: 3,
    name: "Joko Widodo",
    unit: "Bagian Keamanan",
    division: "Security",
    phoneNumber: "081234567892",
    consecutiveDays: 16,
    lastAttendance: "2024-01-07",
    status: "active",
  },
  {
    id: 4,
    name: "Sri Mulyani",
    unit: "Bagian Administrasi",
    division: "Data Entry",
    phoneNumber: "081234567893",
    consecutiveDays: 25,
    lastAttendance: "2023-12-28",
    status: "active",
  },
  {
    id: 5,
    name: "Bambang Sutrisno",
    unit: "Bagian Teknis",
    division: "IT Support",
    phoneNumber: "081234567894",
    consecutiveDays: 19,
    lastAttendance: "2024-01-04",
    status: "disabled",
  },
]

export default function AbsencePage() {
  const [employees, setEmployees] = useState(mockAbsentEmployees)
  const [selectedEmployee, setSelectedEmployee] = useState<(typeof mockAbsentEmployees)[0] | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleDisableEmployee = (employee: (typeof mockAbsentEmployees)[0]) => {
    setSelectedEmployee(employee)
    setShowConfirmDialog(true)
  }

  const confirmDisableEmployee = async () => {
    if (!selectedEmployee) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setEmployees((prev) => prev.map((emp) => (emp.id === selectedEmployee.id ? { ...emp, status: "disabled" } : emp)))
      setShowConfirmDialog(false)
      setSelectedEmployee(null)
      setIsLoading(false)
    }, 1000)
  }

  const activeEmployees = employees.filter((emp) => emp.status === "active")
  const disabledEmployees = employees.filter((emp) => emp.status === "disabled")

  const getDaysBadge = (days: number) => {
    if (days >= 25) return "destructive"
    if (days >= 20) return "secondary"
    return "outline"
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pegawai Tidak Hadir</h1>
            <p className="text-muted-foreground mt-2">
              Kelola pegawai yang tidak hadir lebih dari 15 hari berturut-turut dalam 30 hari terakhir
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Tidak Hadir</CardTitle>
                <UserX className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{employees.length}</div>
                <p className="text-xs text-muted-foreground">Pegawai dengan absen 15+ hari</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Status Aktif</CardTitle>
                <AlertTriangle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">{activeEmployees.length}</div>
                <p className="text-xs text-muted-foreground">Memerlukan tindakan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sudah Dinonaktifkan</CardTitle>
                <UserX className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{disabledEmployees.length}</div>
                <p className="text-xs text-muted-foreground">Pegawai dinonaktifkan</p>
              </CardContent>
            </Card>
          </div>

          {/* Active Employees Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Pegawai Aktif - Memerlukan Tindakan
              </CardTitle>
              <CardDescription>
                Daftar pegawai yang masih aktif namun tidak hadir lebih dari 15 hari berturut-turut
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">No</TableHead>
                      <TableHead>Nama</TableHead>
                      <TableHead>Unit Kerja</TableHead>
                      <TableHead>Divisi</TableHead>
                      <TableHead>No. Telepon</TableHead>
                      <TableHead>Hari Tidak Hadir</TableHead>
                      <TableHead>Kehadiran Terakhir</TableHead>
                      <TableHead className="w-[120px]">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeEmployees.length > 0 ? (
                      activeEmployees.map((employee, index) => (
                        <TableRow key={employee.id}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell className="font-medium">{employee.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="h-4 w-4 text-muted-foreground" />
                              {employee.unit}
                            </div>
                          </TableCell>
                          <TableCell>{employee.division}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              {employee.phoneNumber}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={getDaysBadge(employee.consecutiveDays)}>
                              {employee.consecutiveDays} hari
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(employee.lastAttendance).toLocaleDateString("id-ID")}</TableCell>
                          <TableCell>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDisableEmployee(employee)}
                              disabled={isLoading}
                            >
                              Nonaktifkan
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          Tidak ada pegawai aktif yang memerlukan tindakan
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Disabled Employees Table */}
          {disabledEmployees.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserX className="h-5 w-5 text-muted-foreground" />
                  Pegawai yang Sudah Dinonaktifkan
                </CardTitle>
                <CardDescription>
                  Daftar pegawai yang telah dinonaktifkan karena tidak hadir berkepanjangan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[50px]">No</TableHead>
                        <TableHead>Nama</TableHead>
                        <TableHead>Unit Kerja</TableHead>
                        <TableHead>Divisi</TableHead>
                        <TableHead>No. Telepon</TableHead>
                        <TableHead>Hari Tidak Hadir</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {disabledEmployees.map((employee, index) => (
                        <TableRow key={employee.id} className="opacity-60">
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell className="font-medium">{employee.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="h-4 w-4 text-muted-foreground" />
                              {employee.unit}
                            </div>
                          </TableCell>
                          <TableCell>{employee.division}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              {employee.phoneNumber}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{employee.consecutiveDays} hari</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">Dinonaktifkan</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Confirmation Dialog */}
        <ConfirmationDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          title="Konfirmasi Nonaktifkan Pegawai"
          description={
            selectedEmployee
              ? `Apakah Anda yakin ingin menonaktifkan pegawai ${selectedEmployee.name}? Pegawai ini telah tidak hadir selama ${selectedEmployee.consecutiveDays} hari berturut-turut. Tindakan ini tidak dapat dibatalkan.`
              : ""
          }
          onConfirm={confirmDisableEmployee}
          isLoading={isLoading}
          confirmText="Ya, Nonaktifkan"
          cancelText="Batal"
        />
      </DashboardLayout>
    </AuthGuard>
  )
}
