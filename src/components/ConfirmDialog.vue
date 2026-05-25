<script setup>
defineProps({
  visible: Boolean,
  title: String,
  message: String,
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Transition name="dialog">
    <div v-if="visible" class="dialog-backdrop" @click.self="emit('cancel')">
      <div class="dialog-bubble">
        <!-- Speech bubble tail -->
        <div class="bubble-tail"></div>
        <h3 class="dialog-title">⚠️ {{ title }}</h3>
        <p class="dialog-message">{{ message }}</p>
        <div class="dialog-actions">
          <button class="dialog-btn cancel" @click="emit('cancel')">取消</button>
          <button class="dialog-btn confirm" @click="emit('confirm')">确认</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(45, 27, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 24px;
}

.dialog-bubble {
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-card);
  padding: 28px 32px;
  max-width: 380px;
  width: 100%;
  box-shadow: var(--shadow-big);
  animation: bounce-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
}

.dialog-title {
  font-family: var(--font-title);
  font-size: 20px;
  color: var(--ink);
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.dialog-message {
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--ink-light);
  line-height: 1.5;
  margin-bottom: 24px;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.dialog-btn {
  padding: 10px 28px;
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-round);
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.12s ease;
  line-height: 1;
}

.dialog-btn.cancel {
  background: var(--card-bg);
  color: var(--ink);
  box-shadow: 0 3px 0 var(--ink);
}

.dialog-btn.cancel:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 var(--ink);
}

.dialog-btn.cancel:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

.dialog-btn.confirm {
  background: var(--coral);
  color: white;
  box-shadow: 0 3px 0 #CC4444;
}

.dialog-btn.confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 #CC4444;
}

.dialog-btn.confirm:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 #CC4444;
}

/* Transitions */
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
