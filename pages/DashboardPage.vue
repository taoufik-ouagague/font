<template>
  <div class="dashboard-page">
    <div class="page-header">
      <h1>{{ $t('dashboard.title') }}</h1>
      <p class="subtitle">{{ $t('dashboard.subtitle') }}</p>
    </div>

    <div class="page-content">
      <DashboardView />
    </div>
  </div>
</template>

<script setup>
import DashboardView from '@/views/DashboardView.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped lang="scss">
.dashboard-page {
  padding: 24px;

  .page-header {
    margin-bottom: 32px;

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

  .page-content {
    background: var(--surface);
    border-radius: 8px;
    padding: 16px;
  }
}
</style>
