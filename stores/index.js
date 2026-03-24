import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useClientStore = defineStore('client', () => {
  const clients = ref([])
  const currentClient = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(0)
  const pageSize = ref(10)
  const totalElements = ref(0)
  const totalPages = ref(0)

  return {
    clients,
    currentClient,
    loading,
    error,
    currentPage,
    pageSize,
    totalElements,
    totalPages
  }
})

export const useUserStore = defineStore('user', () => {
  const users = ref([])
  const currentUser = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(0)
  const pageSize = ref(10)
  const totalElements = ref(0)
  const totalPages = ref(0)

  return {
    users,
    currentUser,
    loading,
    error,
    currentPage,
    pageSize,
    totalElements,
    totalPages
  }
})

export const useRoleStore = defineStore('role', () => {
  const roles = ref([])
  const currentRole = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(0)
  const pageSize = ref(10)
  const totalElements = ref(0)
  const totalPages = ref(0)

  return {
    roles,
    currentRole,
    loading,
    error,
    currentPage,
    pageSize,
    totalElements,
    totalPages
  }
})

export const useRightStore = defineStore('right', () => {
  const rights = ref([])
  const currentRight = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(0)
  const pageSize = ref(10)
  const totalElements = ref(0)
  const totalPages = ref(0)

  return {
    rights,
    currentRight,
    loading,
    error,
    currentPage,
    pageSize,
    totalElements,
    totalPages
  }
})

export const useSectorStore = defineStore('sector', () => {
  const sectors = ref([])
  const currentSector = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(0)
  const pageSize = ref(10)
  const totalElements = ref(0)
  const totalPages = ref(0)

  return {
    sectors,
    currentSector,
    loading,
    error,
    currentPage,
    pageSize,
    totalElements,
    totalPages
  }
})

export const useEmployeeStore = defineStore('employee', () => {
  const employees = ref([])
  const loading = ref(false)
  const error = ref(null)

  return {
    employees,
    loading,
    error
  }
})
