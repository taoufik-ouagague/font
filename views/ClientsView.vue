<template>
  <div class="clients-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Clients Management</h2>
        <router-link to="/clients/create" class="btn btn-success">Add Client</router-link>
      </div>

      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
        <p>Loading clients...</p>
      </div>

      <template v-else>
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="form-input"
            placeholder="Search clients..."
            @input="handleSearch"
          />
        </div>

        <table v-if="clientStore.clients.length" class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Code</th>
              <th>Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="client in clientStore.clients" :key="client.id">
              <td>{{ client.id }}</td>
              <td>{{ client.code }}</td>
              <td>{{ client.libelle }}</td>
              <td>
                <span :class="['status', client.active ? 'active' : 'inactive']">
                  {{ client.active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="actions">
                <router-link :to="`/clients/${client.id}/edit`" class="btn btn-primary btn-sm">Edit</router-link>
                <button @click="toggleClient(client)" class="btn btn-sm" :class="client.active ? 'btn-secondary' : 'btn-success'">
                  {{ client.active ? 'Disable' : 'Enable' }}
                </button>
                <button @click="deleteClient(client.id)" class="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="no-data">
          No clients found. <router-link to="/clients/create">Create one</router-link>
        </div>

        <div class="pagination">
          <button
            @click="previousPage"
            :disabled="clientStore.currentPage === 0"
            class="pagination-item"
          >
            Previous
          </button>
          <span class="pagination-info">
            Page {{ clientStore.currentPage + 1 }} of {{ clientStore.totalPages }}
          </span>
          <button
            @click="nextPage"
            :disabled="clientStore.currentPage >= clientStore.totalPages - 1"
            class="pagination-item"
          >
            Next
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { clientsAPI } from '../api'
import { useClientStore } from '../stores'

const clientStore = useClientStore()
const loading = ref(false)
const error = ref('')
const searchQuery = ref('')

const loadClients = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await clientsAPI.listClients(
      clientStore.currentPage,
      clientStore.pageSize
    )
    clientStore.clients = response.data.content
    clientStore.totalElements = response.data.totalElements
    clientStore.totalPages = response.data.totalPages
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load clients'
  } finally {
    loading.value = false
  }
}

const handleSearch = async () => {
  clientStore.currentPage = 0
  await loadClients()
}

const toggleClient = async (client) => {
  try {
    await clientsAPI.enableDisableClient(client.id, !client.active)
    await loadClients()
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to update client'
  }
}

const deleteClient = async (clientId) => {
  if (confirm('Are you sure you want to delete this client?')) {
    try {
      await clientsAPI.deleteClient(clientId)
      await loadClients()
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete client'
    }
  }
}

const nextPage = async () => {
  clientStore.currentPage++
  await loadClients()
}

const previousPage = async () => {
  if (clientStore.currentPage > 0) {
    clientStore.currentPage--
    await loadClients()
  }
}

onMounted(loadClients)
</script>

<style scoped>
.clients-container {
  max-width: 1200px;
  margin: 0 auto;
}

.search-box {
  margin-bottom: 1.5rem;
}

.search-box .form-input {
  max-width: 400px;
}

.no-data {
  text-align: center;
  padding: 2rem;
  color: #718096;
}

.status {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.status.active {
  background: #c6f6d5;
  color: #22543d;
}

.status.inactive {
  background: #fed7d7;
  color: #54742a;
}

.actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
}

.pagination-info {
  padding: 0.5rem 1rem;
  font-weight: 500;
}
</style>
