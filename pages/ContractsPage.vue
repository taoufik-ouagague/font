<template>
  <div class="contracts-page">
    <div class="page-header">
      <div class="header-left">
        <h1>{{ $t('contracts.title') }}</h1>
        <p class="subtitle">{{ $t('contracts.subtitle') }}</p>
      </div>
      <button class="btn-primary" @click="handleCreateNew">
        <i class="fa fa-plus"></i>
        {{ $t('actions.create') }}
      </button>
    </div>

    <div class="page-content">
      <ClientContractsView @create="handleCreateNew" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ClientContractsView from '@/views/ClientContractsView.vue'

const router = useRouter()
const { t } = useI18n()

const handleCreateNew = () => {
  router.push({ name: 'ClientContractForm', params: { id: 'new' } })
}
</script>

<style scoped lang="scss">
.contracts-page {
  padding: 24px;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;

    .header-left {
      flex: 1;

      h1 {
        font-size: 28px;
        font-weight: 600;
        margin: 0 0 8px 0;
        color: var(--text-primary);
      }

      .subtitle {
        font-size: 14px;
        color: var(--text-secondary);
        margin: 0;
      }
    }

    .btn-primary {
      padding: 10px 16px;
      background: var(--primary);
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;

      &:hover {
        background: var(--primary-dark);
        transform: translateY(-2px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
    }
  }

  .page-content {
    background: var(--surface);
    border-radius: 8px;
    padding: 16px;
  }
}
</style>
