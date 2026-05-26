<script setup>
defineProps({
  showHistory: Boolean,
})

const emit = defineEmits(['toggle-history'])
</script>

<template>
  <header class="cartoon-header">
    <!-- Decorative banner top -->
    <div class="header-banner">
      <div class="banner-star left">⭐</div>
      <div class="header-left">
        <span class="header-logo">🎲</span>
        <h1 class="header-title">宝宝的随机日常</h1>
      </div>
      <button
        class="history-btn"
        :class="{ active: showHistory }"
        @click="emit('toggle-history')"
        title="历史记录"
      >
        📜
        <span>历史</span>
      </button>
      <div class="banner-star right">⭐</div>
    </div>
  </header>
</template>

<style scoped>
.cartoon-header {
  padding: 14px 0 0;
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--cream);
}

.header-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 10px 20px;
  background: linear-gradient(135deg, var(--sunny), var(--orange));
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-card) var(--radius-card) var(--radius-card) var(--radius-card);
  box-shadow: var(--shadow-chunky);
  position: relative;
  gap: 8px;
}

.banner-star {
  font-size: 20px;
  flex-shrink: 0;
  animation: wiggle 3s ease-in-out infinite;
}

.banner-star.left {
  animation-delay: 0s;
}

.banner-star.right {
  animation-delay: 1.5s;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.header-logo {
  font-size: 32px;
  line-height: 1;
  flex-shrink: 0;
}

.header-title {
  font-family: var(--font-title);
  font-size: 24px;
  color: var(--ink);
  letter-spacing: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.history-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-round);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 3px 0 var(--ink);
  flex-shrink: 0;
  line-height: 1;
}

.history-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 var(--ink);
}

.history-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 var(--ink);
}

.history-btn.active {
  background: var(--coral);
  color: white;
}

@media (max-width: 768px) {
  .header-title {
    font-size: 18px;
  }
  .header-logo {
    font-size: 26px;
  }
  .history-btn span {
    display: none;
  }
  .banner-star {
    display: none;
  }
  .header-banner {
    padding: 8px 14px;
  }
}
</style>
