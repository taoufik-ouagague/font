<template>
  <div class="role-rights-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Manage Role Rights</h2>
        <router-link to="/roles" class="btn btn-secondary">Back to Roles</router-link>
      </div>

      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
        <p>Loading rights...</p>
      </div>

      <template v-else>
        <div class="rights-section">
          <h3>Available Rights</h3>
          <div class="rights-grid">
            <div
              v-for="right in availableRights"
              :key="right.id"
              class="right-item"
            >
              <input
                :id="`right-${right.id}`"
                type="checkbox"
                :checked="isRightSelected(right.id)"
                @change="toggleRight(right.id)"
              />
              <label :for="`right-${right.id}`">{{ right.libelle }}</label>
            </div>
          </div>

          <div class="form-actions">
            <button @click="saveRights" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Saving...' : 'Save Rights' }}
            </button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { rightsAPI, roleRightsAPI } from '../api'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const saving = ref(false)
const error = ref('')
const success = ref('')
const availableRights = ref([])
const selectedRights = ref(new Set())

const isRightSelected = (rightId) => {
  return selectedRights.value.has(rightId)
}

const toggleRight = (rightId) => {
  if (selectedRights.value.has(rightId)) {
    selectedRights.value.delete(rightId)
  } else {
    selectedRights.value.add(rightId)
  }
}

const loadRights = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await rightsAPI.listRights(0, 100)
    availableRights.value = response.data.content

    // Load current role rights
    const roleRightsResponse = await roleRightsAPI.getRoleDroits(route.params.id)
    if (roleRightsResponse.data && Array.isArray(roleRightsResponse.data)) {
      selectedRights.value = new Set(roleRightsResponse.data)
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load rights'
  } finally {
    loading.value = false
  }
}

const saveRights = async () => {
  saving.value = true
  error.value = ''
  success.value = ''

  try {
    const rightsArray = Array.from(selectedRights.value)
    await roleRightsAPI.affecterDroit(route.params.id, rightsArray)
    success.value = 'Rights saved successfully!'
    setTimeout(() => {
      router.push('/roles')
    }, 1500)
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to save rights'
  } finally {
    saving.value = false
  }
}

onMounted(loadRights)
</script>

<style scoped>
.role-rights-container {
  max-width: 800px;
  margin: 0 auto;
}

.rights-section {
  padding: 1.5rem 0;
}

.rights-section h3 {
  margin-bottom: 1.5rem;
  color: #2d3748;
}

.rights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.right-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  transition: background 0.3s;
}

.right-item:hover {
  background: #f7fafc;
}

.right-item input {
  cursor: pointer;
  width: 18px;
  height: 18px;
}

.right-item label {
  cursor: pointer;
  margin: 0;
  flex: 1;
}

.form-actions {
  display: flex;
  gap: 1rem;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
}

.alert-success {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
