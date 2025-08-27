// API client for communicating with Laravel backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

class ApiClient {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("auth_token")
    return {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const config: RequestInit = {
      headers: this.getAuthHeaders(),
      ...options,
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error("API request failed:", error)
      throw error
    }
  }

  // Authentication
  async login(credentials: { username: string; password: string }) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    })
  }

  async logout() {
    return this.request("/auth/logout", { method: "POST" })
  }

  // Pegawai endpoints
  async getPegawai(params?: Record<string, any>) {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : ""
    return this.request(`/pegawai${queryString}`)
  }

  async createPegawai(data: Partial<any>) {
    return this.request("/pegawai", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updatePegawai(id: number, data: Partial<any>) {
    return this.request(`/pegawai/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async disablePegawai(id: number) {
    return this.request(`/pegawai/${id}/disable`, {
      method: "POST",
    })
  }

  // Absensi endpoints
  async getAbsensi(filter?: any) {
    const queryString = filter ? `?${new URLSearchParams(filter as any).toString()}` : ""
    return this.request(`/absensi${queryString}`)
  }

  async createAbsensi(data: Partial<any>) {
    return this.request("/absensi", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Ketidakhadiran endpoints
  async getKetidakhadiran(filter?: any) {
    const queryString = filter ? `?${new URLSearchParams(filter as any).toString()}` : ""
    return this.request(`/ketidakhadiran${queryString}`)
  }

  async getLongAbsence() {
    return this.request("/ketidakhadiran/long-absence")
  }

  // Export endpoints
  async exportData(params: {
    type: string
    format: string
    filter?: Record<string, any>
  }) {
    return this.request("/export", {
      method: "POST",
      body: JSON.stringify(params),
    })
  }

  async getExportLogs() {
    return this.request("/export/logs")
  }

  // Dashboard stats
  async getDashboardStats() {
    return this.request("/dashboard/stats")
  }
}

export const apiClient = new ApiClient()

// Import types for use in components
export type {
  Pegawai,
  Absensi,
  Ketidakhadiran,
  AdminUser,
  ExportLog,
  ApiResponse,
  PaginatedResponse,
  AttendanceFilter,
  AbsenceFilter,
} from "./database-types"
