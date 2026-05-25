<script setup>
defineProps({
  sessions: Array,
  activeId: [Number, null],
  open: Boolean,
})

const emit = defineEmits(['select', 'delete', 'close'])

function formatTime(ts) {
  const d = new Date(ts)
  const month = (d.getMonth() + 1).toString().padStart(2, '0')
  const day = d.getDate().toString().padStart(2, '0')
  return `${month}/${day}`
}
</script>

<template>
  <!-- Desktop sidebar -->
  <aside class="sidebar">
    <div class="sidebar-header">
      <h3 class="sidebar-title">📁 保存的决策</h3>
    </div>

    <div v-if="sessions.length === 0" class="sidebar-empty">
      <span class="empty-icon">📂</span>
      <p>还没有保存的决策</p>
      <p class="empty-hint">命名后点击 💾 保存</p>
    </div>

    <div v-else class="sidebar-list">
      <button
        v-for="s in sessions"
        :key="s.id"
        class="session-item"
        :class="{ active: s.id === activeId }"
        @click="emit('select', s)"
      >
        <span class="sess-icon">📋</span>
        <div class="sess-info">
          <span class="sess-name">{{ s.name }}</span>
          <span class="sess-meta">{{ s.options.length }} 项 · {{ formatTime(s.createdAt) }}</span>
        </div>
        <button
          class="sess-delete"
          @click.stop="emit('delete', s.id)"
          title="删除"
        >
          🗑️
        </button>
      </button>
    </div>
  </aside>

  <!-- Mobile overlay sidebar -->
  <Transition name="side-overlay">
    <div v-if="open" class="mobile-backdrop" @click.self="emit('close')">
      <aside class="mobile-sidebar">
        <div class="sidebar-header">
          <h3 class="sidebar-title">📁 保存的决策</h3>
          <button class="close-btn" @click="emit('close')">❌</button>
        </div>

        <div v-if="sessions.length === 0" class="sidebar-empty">
          <span class="empty-icon">📂</span>
          <p>还没有保存的决策</p>
          <p class="empty-hint">命名后点击 💾 保存</p>
        </div>

        <div v-else class="sidebar-list">
          <button
            v-for="s in sessions"
            :key="s.id"
            class="session-item"
            :class="{ active: s.id === activeId }"
            @click="emit('select', s)"
          >
            <span class="sess-icon">📋</span>
            <div class="sess-info">
              <span class="sess-name">{{ s.name }}</span>
              <span class="sess-meta">{{ s.options.length }} 项 · {{ formatTime(s.createdAt) }}</span>
            </div>
            <button
              class="sess-delete"
              @click.stop="emit('delete', s.id)"
              title="删除"
            >
              🗑️
            </button>
          </button>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
/* ===== Desktop sidebar ===== */
.sidebar {
  width: 200px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink-light);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
  max-height: fit-content;
  position: sticky;
  top: 80px;
}

.sidebar-header {
  padding: 14px 14px 10px;
  border-bottom: 2px solid #E8E0D0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sidebar-title {
  font-family: var(--font-title);
  font-size: 15px;
  color: var(--ink);
  letter-spacing: 0.5px;
}

.sidebar-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--ink-light);
  font-family: var(--font-body);
  font-size: 15px;
}

.empty-icon {
  font-size: 32px;
  display: block;
  margin-bottom: 8px;
  opacity: 0.5;
}

.empty-hint {
  font-size: 13px;
  opacity: 0.5;
  margin-top: 4px;
}

.sidebar-list {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
  max-height: 420px;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 10px;
  background: var(--cream);
  border: 2px solid transparent;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.12s ease;
  text-align: left;
  width: 100%;
  font-family: inherit;
}

.session-item:hover {
  border-color: var(--ink-light);
  background: var(--card-bg);
  transform: translateX(2px);
}

.session-item.active {
  border-color: var(--coral);
  background: #FFF5F0;
}

.sess-icon {
  font-size: 16px;
  flex-shrink: 0;
  line-height: 1;
}

.sess-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sess-name {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--ink);
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sess-meta {
  font-size: 11px;
  color: var(--ink-light);
  opacity: 0.6;
  line-height: 1;
}

.sess-delete {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  transition: all 0.12s ease;
  flex-shrink: 0;
}

.session-item:hover .sess-delete {
  opacity: 1;
}

.sess-delete:hover {
  background: rgba(255, 107, 107, 0.12);
  transform: scale(1.15);
}

/* ===== Mobile overlay ===== */
.mobile-backdrop {
  display: none;
}

/* Mobile overlay transition */
.side-overlay-enter-active,
.side-overlay-leave-active {
  transition: opacity 0.2s ease;
}
.side-overlay-enter-from,
.side-overlay-leave-to {
  opacity: 0;
}

@media (max-width: 820px) {
  .sidebar {
    display: none;
  }

  .mobile-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(45, 27, 0, 0.35);
    z-index: 150;
  }

  .mobile-sidebar {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 280px;
    max-width: 80vw;
    background: var(--cream);
    border-right: var(--border-thick) solid var(--ink);
    animation: slideInRight 0.25s ease;
    display: flex;
    flex-direction: column;
    box-shadow: 4px 0 0 rgba(45, 27, 0, 0.1);
  }

  .close-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 2px solid var(--ink);
    border-radius: 50%;
    background: var(--card-bg);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.12s ease;
  }

  .close-btn:hover {
    transform: scale(1.1);
  }
}

@media (min-width: 821px) {
  .mobile-backdrop {
    display: none !important;
  }
}
</style>
