<template>
  <button
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      { 'is-loading': isLoading },
      { 'is-disabled': disabled }
    ]"
    :disabled="disabled || isLoading"
    @click="$emit('click')"
  >
    <span v-if="isLoading" class="spinner"></span>
    <slot v-if="!isLoading">{{ label }}</slot>
  </button>
</template>

<script setup>
defineProps({
  label: String,
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'danger', 'success'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  disabled: Boolean,
  isLoading: Boolean
})

defineEmits(['click'])
</script>

<style scoped lang="scss">
.btn {
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &.btn-primary {
    background: var(--primary);
    color: white;

    &:hover:not(.is-disabled) {
      background: var(--primary-dark);
      transform: translateY(-2px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }

  &.btn-secondary {
    background: var(--secondary);
    color: white;

    &:hover:not(.is-disabled) {
      background: var(--secondary-dark);
    }
  }

  &.btn-danger {
    background: var(--danger);
    color: white;

    &:hover:not(.is-disabled) {
      background: var(--danger-dark);
    }
  }

  &.btn-success {
    background: var(--success);
    color: white;

    &:hover:not(.is-disabled) {
      background: var(--success-dark);
    }
  }

  &.btn-sm {
    padding: 6px 12px;
    font-size: 12px;
  }

  &.btn-md {
    padding: 10px 16px;
    font-size: 14px;
  }

  &.btn-lg {
    padding: 12px 20px;
    font-size: 16px;
  }

  &.is-disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
