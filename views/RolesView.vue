<template>
  <div class="roles-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Roles Management</h2>
        <router-link to="/roles/create" class="btn btn-success">Add Role</router-link>
      </div>

      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
        <p>Loading roles...</p>
      </div>

      <template v-else>
        <table v-if="roleStore.roles.length" class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="role in roleStore.roles" :key="role.id">
              <td>{{ role.id }}</td>
              <td>{{ role.libelle }}</td>
              <td class="actions">
                <router-link :to="`/roles/${role.id}/edit`" class="btn btn-primary btn-sm">Edit</router-link>
                <router-link :to="`/roles/${role.id}/rights`" class="btn btn-info btn-sm">Manage Rights</router-link>
                <button @click="deleteRole(role.id)" class="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="no-data">
          No roles found. <router-link to="/roles/create">Create one</router-link>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { rolesAPI } from '../api'
import { useRoleStore } from '../stores'

const roleStore = useRoleStore()
const loading = ref(false)
const error = ref('')

const loadRoles = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await rolesAPI.listRoles(0, 100)
    roleStore.roles = response.data.content
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load roles'
  } finally {
    loading.value = false
  }
}

const deleteRole = async (roleId) => {
  if (confirm('Are you sure?')) {
    try {
      await rolesAPI.deleteRole(roleId)
      await loadRoles()
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete role'
    }
  }
}

onMounted(loadRoles)
</script>

<style scoped>
.roles-container {
  max-width: 1200px;
  margin: 0 auto;
}

.no-data {
  text-align: center;
  padding: 2rem;
  color: #718096;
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

.btn-info {
  background: #4299e1;
  color: white;
}

.btn-info:hover {
  background: #3182ce;
}
</style>
