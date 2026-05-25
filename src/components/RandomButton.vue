<script setup>
defineProps({
  disabled: Boolean,
  isRolling: Boolean,
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    class="big-btn"
    :class="{
      'is-disabled': disabled && !isRolling,
      'is-rolling': isRolling,
    }"
    :disabled="disabled && !isRolling"
    @click="emit('click')"
  >
    <span v-if="isRolling" class="btn-label rolling">
      <span class="slot-icon">🎰</span>
      <span>抽选中...</span>
    </span>
    <span v-else class="btn-label idle">
      <span class="slot-icon">🎲</span>
      <span>随机选择!</span>
    </span>
  </button>
</template>

<style scoped>
.big-btn {
  width: 100%;
  padding: 18px 24px;
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-card);
  background: linear-gradient(180deg, var(--coral-glow) 0%, var(--coral) 50%, var(--coral-dark) 100%);
  color: white;
  font-family: var(--font-title);
  font-size: 26px;
  cursor: pointer;
  transition: all 0.12s ease;
  box-shadow: 0 6px 0 var(--ink);
  position: relative;
  letter-spacing: 2px;
  text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.15);
}

.big-btn::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 10%;
  right: 10%;
  height: 30%;
  background: linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 100%);
  border-radius: 12px;
  pointer-events: none;
}

.big-btn:hover:not(:disabled):not(.is-rolling) {
  transform: translateY(-4px);
  box-shadow: 0 10px 0 var(--ink);
  filter: brightness(1.05);
}

.big-btn:active:not(:disabled):not(.is-rolling) {
  transform: translateY(2px);
  box-shadow: 0 3px 0 var(--ink);
}

.big-btn.is-disabled {
  background: #D0C8B8;
  box-shadow: 0 4px 0 #A09888;
  border-color: #A09888;
  cursor: not-allowed;
  text-shadow: none;
}

.big-btn.is-disabled::after {
  display: none;
}

.big-btn.is-rolling {
  cursor: wait;
  animation: wiggle 0.3s ease-in-out infinite;
}

.btn-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  z-index: 1;
}

.slot-icon {
  font-size: 30px;
  line-height: 1;
}

.idle .slot-icon {
  animation: wiggle 2s ease-in-out infinite;
}
</style>
