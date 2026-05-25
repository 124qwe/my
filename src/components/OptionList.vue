<script setup>
import OptionItem from './OptionItem.vue'

defineProps({
  options: Array,
  highlightedId: [Number, String, null],
  celebrationId: [Number, String, null],
  disabled: Boolean,
})

const emit = defineEmits(['delete-option', 'update-option', 'clear-all', 'load-sample'])
</script>

<template>
  <div class="option-list">
    <div v-if="options.length > 0" class="list-top">
      <span class="count-badge">
        📋 共 <strong>{{ options.length }}</strong> 项
      </span>
      <div class="list-actions">
        <button class="tag-btn" @click="emit('load-sample')" title="填充示例">
          🍽️ 示例
        </button>
        <button class="tag-btn danger" @click="emit('clear-all')" title="清空">
          🧹 清空
        </button>
      </div>
    </div>

    <TransitionGroup v-if="options.length > 0" tag="div" class="option-items" name="list">
      <OptionItem
        v-for="opt in options"
        :key="opt.id"
        :option="opt"
        :highlighted="highlightedId === opt.id"
        :celebrating="celebrationId === opt.id"
        :disabled="disabled"
        @delete="emit('delete-option', opt.id)"
        @update="(data) => emit('update-option', opt.id, data)"
      />
    </TransitionGroup>

    <div v-else class="empty-state">
      <div class="empty-illustration">
        <span class="empty-emoji">🤔</span>
        <span class="empty-emoji small left">✨</span>
        <span class="empty-emoji small right">❓</span>
      </div>
      <p class="empty-title">还没有选项！</p>
      <p class="empty-hint">在上方添加一些选项，然后让命运帮你做决定吧！</p>
      <button class="sample-btn" @click="emit('load-sample')">
        🍽️ 试试示例数据
      </button>
    </div>
  </div>
</template>

<style scoped>
.option-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.list-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
}

.count-badge {
  font-size: 15px;
  color: var(--ink-light);
  font-family: var(--font-body);
}

.count-badge strong {
  font-family: var(--font-result);
  font-size: 17px;
  color: var(--coral);
}

.list-actions {
  display: flex;
  gap: 6px;
}

.tag-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: var(--card-bg);
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 2px 0 var(--ink);
  line-height: 1;
}

.tag-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 var(--ink);
  border-color: var(--teal);
}

.tag-btn:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

.tag-btn.danger:hover {
  border-color: var(--coral);
}

/* Option items container */
.option-items {
  position: relative;
}

.option-items > * {
  margin-bottom: 10px;
}

.option-items > *:last-child {
  margin-bottom: 0;
}

/* TransitionGroup */
.list-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.list-leave-active {
  transition: all 0.2s ease;
  position: absolute;
  width: 100%;
  left: 0;
}
.list-enter-from {
  opacity: 0;
  transform: translateX(-30px) scale(0.9);
}
.list-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.8);
}
.list-move {
  transition: transform 0.3s ease;
}

/* Empty state */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 56px 24px;
  text-align: center;
}

.empty-illustration {
  position: relative;
  margin-bottom: 20px;
}

.empty-emoji {
  font-size: 64px;
  line-height: 1;
  display: block;
  animation: float 3s ease-in-out infinite;
}

.empty-emoji.small {
  font-size: 24px;
  position: absolute;
  top: -10px;
  animation: wiggle 2.5s ease-in-out infinite;
}

.empty-emoji.small.left {
  left: -40px;
  animation-delay: 0.5s;
}

.empty-emoji.small.right {
  right: -40px;
  animation-delay: 1s;
}

.empty-title {
  font-family: var(--font-title);
  font-size: 22px;
  color: var(--ink);
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.empty-hint {
  font-size: 16px;
  color: var(--ink-light);
  opacity: 0.7;
  max-width: 260px;
  line-height: 1.5;
  margin-bottom: 24px;
}

.sample-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--sunny);
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-round);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 4px 0 var(--ink);
}

.sample-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 0 var(--ink);
}

.sample-btn:active {
  transform: translateY(1px);
  box-shadow: 0 2px 0 var(--ink);
}
</style>
