<template>
  <div class="form-group">
    <label :for="id" class="form-label" :class="{ 'is-required': required }">
      {{ label }}
    </label>

    <input
      :id="id"
      v-bind="$attrs"
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      :disabled="disabled"
      class="form-input"
      :class="{ 'is-error': error, 'is-disabled': disabled }"
      @input="$emit('update:modelValue', $event.target.value)"
      @blur="$emit('blur')"
      @focus="$emit('focus')"
    />

    <span v-if="error" class="form-error">{{ error }}</span>
    <small v-if="hint" class="form-hint">{{ hint }}</small>
  </div>
</template>

<script setup>
defineProps({
  id: String,
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  modelValue: [String, Number],
  placeholder: String,
  error: String,
  hint: String,
  required: Boolean,
  disabled: Boolean
})

defineEmits(['update:modelValue', 'blur', 'focus'])
</script>

<style scoped lang="scss">
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;

  .form-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 6px;

    &.is-required::after {
      content: ' *';
      color: var(--danger);
    }
  }

  .form-input {
    padding: 10px 12px;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-size: 14px;
    color: var(--text-primary);
    background: var(--surface);
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(var(--primary-rgb), 0.1);
    }

    &.is-error {
      border-color: var(--danger);

      &:focus {
        box-shadow: 0 0 0 2px rgba(var(--danger-rgb), 0.1);
      }
    }

    &.is-disabled {
      opacity: 0.6;
      cursor: not-allowed;
      background: var(--disabled);
    }
  }

  .form-error {
    font-size: 12px;
    color: var(--danger);
    margin-top: 4px;
  }

  .form-hint {
    font-size: 12px;
    color: var(--text-secondary);
    margin-top: 4px;
  }
}
</style>
