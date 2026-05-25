<script setup>
import { ref, nextTick } from 'vue'

const emit = defineEmits(['add'])
defineProps({ disabled: Boolean })

const inputText = ref('')
const inputRef = ref(null)
const shaking = ref(false)

async function handleAdd() {
  if (!inputText.value.trim()) {
    shaking.value = true
    setTimeout(() => { shaking.value = false }, 400)
    return
  }

  const lines = inputText.value.split('\n').filter((l) => l.trim())
  for (const line of lines) {
    emit('add', line.trim())
  }
  inputText.value = ''
  await nextTick()
  inputRef.value?.focus()
}

function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleAdd()
  }
}
</script>

<template>
  <div class="option-input" :class="{ shaking }">
    <div class="input-wrapper">
      <input
        ref="inputRef"
        v-model="inputText"
        type="text"
        class="input-field"
        placeholder="✏️ 输入选项，回车添加..."
        :disabled="disabled"
        @keydown="handleKeydown"
      />
      <button class="add-btn" :disabled="disabled" @click="handleAdd">
        ➕
      </button>
    </div>
    <p v-if="!inputText" class="input-hint">💡 支持多行粘贴，每行一个选项</p>
  </div>
</template>

<style scoped>
.option-input {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.option-input.shaking .input-wrapper {
  border-color: var(--coral);
  background: #FFF0F0;
  animation: shake 0.4s ease;
}

.input-wrapper {
  display: flex;
  align-items: center;
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink-light);
  border-radius: var(--radius-card);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: var(--shadow-soft);
}

.input-wrapper:focus-within {
  border-color: var(--coral);
  box-shadow: 0 4px 0 rgba(255, 107, 107, 0.15);
}

.input-field {
  flex: 1;
  padding: 14px 18px;
  border: none;
  outline: none;
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--ink);
  background: transparent;
  min-width: 0;
}

.input-field::placeholder {
  color: var(--ink-light);
  opacity: 0.5;
}

.input-field:disabled {
  opacity: 0.5;
}

.add-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border: none;
  background: var(--teal);
  color: white;
  font-size: 22px;
  cursor: pointer;
  transition: all 0.15s ease;
  flex-shrink: 0;
  position: relative;
}

.add-btn:hover:not(:disabled) {
  background: var(--teal-dark);
  transform: scale(1.05);
}

.add-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.add-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.input-hint {
  font-size: 14px;
  color: var(--ink-light);
  opacity: 0.6;
  padding: 0 4px;
}
</style>
