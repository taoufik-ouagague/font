<template>
  <div class="card" :class="{ 'is-loading': isLoading }">
    <div v-if="showHeader" class="card-header">
      <h3>{{ title }}</h3>
      <button v-if="closeBtn" class="close-btn" @click="$emit('close')">
        <i class="fa fa-times"></i>
      </button>
    </div>

    <div class="card-body">
      <slot></slot>
    </div>

    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer"></slot>
    </div>

    <div v-if="isLoading" class="card-overlay">
      <div class="spinner"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  isLoading: Boolean,
  closeBtn: Boolean,
  showHeader: {
    type: Boolean,
    default: true
  }
})

defineEmits(['close'])
</script>

<style scoped lang="scss">
.card {
  background: var(--surface);
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  position: relative;

  &.is-loading {
    pointer-events: none;
    opacity: 0.6;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid var(--border);

    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-secondary);
      font-size: 18px;
      transition: color 0.2s;

      &:hover {
        color: var(--text-primary);
      }
    }
  }

  .card-body {
    padding: 16px;
  }

  .card-footer {
    padding: 16px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .card-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 8px;

    .spinner {
      width: 32px;
      height: 32px;
      border: 3px solid rgba(0, 0, 0, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
