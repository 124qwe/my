<script setup>
import { ref, nextTick } from 'vue'
import WeightSlider from './WeightSlider.vue'

const props = defineProps({
  option: Object,
  highlighted: Boolean,
  celebrating: Boolean,
  disabled: Boolean,
})

const emit = defineEmits(['delete', 'update'])

const editing = ref(false)
const editName = ref('')
const editInput = ref(null)

const emojiList = ['🍕', '🍜', '🌮', '🍔', '🍣', '🥗', '🍩', '🧁', '🍦', '🌯', '🥘', '🍝', '🍛', '🍱', '🥟', '🍪', '🎂', '☕']

const itemEmoji = emojiList[Math.floor(Math.random() * emojiList.length)]

function startEdit() {
  if (props.disabled) return
  editing.value = true
  editName.value = props.option.name
  nextTick(() => editInput.value?.focus())
}

function saveEdit() {
  const trimmed = editName.value.trim()
  if (trimmed && trimmed !== props.option.name) {
    emit('update', { name: trimmed })
  }
  editing.value = false
}

function cancelEdit() {
  editing.value = false
  editName.value = props.option.name
}

function handleWeightUpdate(val) {
  emit('update', { weight: val })
}
</script>

<template>
  <div
    class="option-item"
    :class="{
      'is-highlighted': highlighted && !celebrating,
      'is-celebrating': celebrating,
    }"
  >
    <!-- Display mode -->
    <template v-if="!editing">
      <span class="item-emoji">{{ itemEmoji }}</span>
      <div class="option-name" @click="startEdit" :title="option.name">
        {{ option.name }}
      </div>
    </template>

    <!-- Edit mode -->
    <input
      v-else
      ref="editInput"
      v-model="editName"
      class="option-edit-input"
      @blur="saveEdit"
      @keydown.enter="saveEdit"
      @keydown.escape="cancelEdit"
    />

    <div class="option-right">
      <WeightSlider
        :value="option.weight"
        :disabled="disabled"
        @update="handleWeightUpdate"
      />
      <button
        v-show="!editing"
        class="delete-btn"
        :disabled="disabled"
        @click="$emit('delete')"
        title="删除"
      >
        ❌
      </button>
    </div>
  </div>
</template>

<style scoped>
.option-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink-light);
  border-radius: var(--radius-card);
  transition: all 0.15s ease;
  box-shadow: var(--shadow-soft);
}

.option-item:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-chunky);
}

.option-item.is-highlighted {
  border-color: var(--coral);
  background: #FFF5F0;
  animation: squish 0.3s ease;
  box-shadow: 0 4px 0 rgba(255, 107, 107, 0.2);
}

.option-item.is-celebrating {
  border-color: var(--sunny);
  background: #FFFDF0;
  box-shadow: 0 0 0 4px rgba(255, 217, 61, 0.25);
  transform: scale(1.02);
}

.item-emoji {
  font-size: 22px;
  line-height: 1;
  flex-shrink: 0;
}

.option-name {
  font-family: var(--font-body);
  font-size: 19px;
  color: var(--ink);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 8px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background 0.15s ease;
}

.option-name:hover {
  background: rgba(255, 107, 107, 0.08);
}

.option-edit-input {
  flex: 1;
  padding: 8px 12px;
  border: var(--border-thick) solid var(--coral);
  border-radius: 12px;
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--ink);
  outline: none;
  background: white;
  min-width: 0;
  box-shadow: 0 2px 0 rgba(255, 107, 107, 0.2);
}

.option-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: transparent;
  font-size: 14px;
  cursor: pointer;
  opacity: 0;
  transition: all 0.15s ease;
  flex-shrink: 0;
  line-height: 1;
}

.option-item:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover:not(:disabled) {
  background: rgba(255, 107, 107, 0.12);
  transform: scale(1.2);
}

.delete-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
</style>
