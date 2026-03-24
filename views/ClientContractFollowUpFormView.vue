<template>
  <div class="form-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">{{ isEdit ? 'Edit Follow-up' : 'Create Follow-up' }}</h2>
      </div>

      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="code" class="form-label">Code *</label>
          <input
            id="code"
            v-model="formData.code"
            type="text"
            class="form-input"
            required
            placeholder="Enter follow-up code"
          />
        </div>

        <div class="form-group">
          <label for="licenceCle" class="form-label">License Key *</label>
          <input
            id="licenceCle"
            v-model="formData.licenceCle"
            type="text"
            class="form-input"
            required
            placeholder="e.g., KEY-GGL-2024-Q1"
          />
        </div>

        <div class="form-group">
          <label for="mntContrat" class="form-label">Amount *</label>
          <input
            id="mntContrat"
            v-model.number="formData.mntContrat"
            type="number"
            class="form-input"
            required
            step="0.01"
            placeholder="0.00"
          />
        </div>

        <div class="form-group">
          <label for="dateDebut" class="form-label">Start Date *</label>
          <input
            id="dateDebut"
            v-model="formData.dateDebut"
            type="datetime-local"
            class="form-input"
            required
          />
        </div>

        <div class="form-group">
          <label for="dateFin" class="form-label">End Date *</label>
          <input
            id="dateFin"
            v-model="formData.dateFin"
            type="datetime-local"
            class="form-input"
            required
          />
        </div>

        <div class="form-group">
          <label for="clientsContratsId" class="form-label">Client Contract ID *</label>
          <input
            id="clientsContratsId"
            v-model.number="formData.clientsContratsId"
            type="number"
            class="form-input"
            required
            placeholder="Contract ID"
          />
        </div>

        <div class="form-group">
          <label for="organismeId" class="form-label">Organization ID *</label>
          <input
            id="organismeId"
            v-model.number="formData.organismeId"
            type="number"
            class="form-input"
            required
            placeholder="Organization ID"
          />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Saving...' : isEdit ? 'Update' : 'Create' }}
          </button>
          <router-link to="/contract-followups" class="btn btn-secondary">Cancel</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { clientContractFollowUpAPI } from '../api'

const router = useRouter()
const route = useRoute()

const isEdit = ref(false)
const loading = ref(false)
const error = ref('')

const formData = ref({
  code: '',
  licenceCle: '',
  mntContrat: 0,
  dateDebut: '',
  dateFin: '',
  clientsContratsId: '',
  organismeId: '',
  status: '1'
})

const loadFollowUp = async () => {
  try {
    const response = await clientContractFollowUpAPI.getFollowUp(route.params.id)
    formData.value = {
      code: response.data.code,
      licenceCle: response.data.licenceCle,
      mntContrat: response.data.mntContrat,
      dateDebut: response.data.dateDebut,
      dateFin: response.data.dateFin,
      clientsContratsId: response.data.clientsContratsId,
      organismeId: response.data.organismeId,
      status: response.data.status
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load follow-up'
  }
}

const handleSubmit = async () => {
  loading.value = true
  error.value = ''

  try {
    if (isEdit.value) {
      await clientContractFollowUpAPI.updateFollowUp(route.params.id, formData.value)
    } else {
      await clientContractFollowUpAPI.createFollowUp(formData.value)
    }
    router.push('/contract-followups')
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to save follow-up'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (route.params.id) {
    isEdit.value = true
    loadFollowUp()
  }
})
</script>

<style scoped>
.form-container {
  padding: 2rem;
}

.card {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

.card-header {
  margin-bottom: 2rem;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-primary);
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 0.95rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  justify-content: flex-start;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-block;
  transition: all 0.2s;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.alert {
  padding: 1rem;
  border-radius: 0.375rem;
  margin-bottom: 1rem;
}

.alert-error {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}
</style>
