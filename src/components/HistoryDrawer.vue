<script setup>
import { ref } from 'vue'

defineProps({
  visible: Boolean,
  records: Array,
})

const emit = defineEmits(['close', 'delete-record', 'clear-history'])

const expandedId = ref(null)

function toggleExpand(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function formatTime(ts) {
  return new Date(ts).toLocaleString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <Transition name="drawer">
    <div v-if="visible" class="backdrop" @click.self="emit('close')">
      <aside class="drawer">
        <div class="drawer-top">
          <h2 class="drawer-title">📜 历史记录</h2>
          <button class="close-btn" @click="emit('close')" title="关闭">
            ❌
          </button>
        </div>

        <div v-if="records.length > 0" class="drawer-tools">
          <button class="clear-btn" @click="emit('clear-history')" title="清空全部">
            🧹 清空全部
          </button>
        </div>

        <!-- Empty -->
        <div v-if="records.length === 0" class="empty-drawer">
          <span class="empty-drawer-icon">🕰️</span>
          <p>还没有记录</p>
          <p class="empty-sub">开始抽一个吧！🎲</p>
        </div>

        <!-- Records -->
        <div v-else class="records-list">
          <div
            v-for="record in records"
            :key="record.id"
            class="record-card"
            :class="{ expanded: expandedId === record.id }"
          >
            <div class="record-main" @click="toggleExpand(record.id)">
              <span class="record-time">🕐 {{ formatTime(record.timestamp) }}</span>
              <span class="record-result">{{ record.result }}</span>
              <button
                class="record-del"
                @click.stop="emit('delete-record', record.id)"
                title="删除"
              >
                ❌
              </button>
            </div>
            <Transition name="expand">
              <div v-if="expandedId === record.id" class="record-detail">
                <p class="detail-label">📋 所有选项：</p>
                <div class="detail-tags">
                  <span
                    v-for="opt in record.options"
                    :key="opt.name"
                    class="detail-tag"
                    :class="{ winner: opt.name === record.result }"
                  >
                    {{ opt.name }}
                    <small>({{ opt.weight }})</small>
                  </span>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(45, 27, 0, 0.35);
  z-index: 100;
  animation: fadeIn 0.2s ease;
}

.drawer {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 360px;
  max-width: 90vw;
  background: var(--cream);
  border-left: var(--border-thick) solid var(--ink);
  box-shadow: -4px 0 0 rgba(45, 27, 0, 0.1);
  animation: slideInRight 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 14px;
  border-bottom: var(--border-thick) solid var(--ink);
  flex-shrink: 0;
}

.drawer-title {
  font-family: var(--font-title);
  font-size: 22px;
  color: var(--ink);
  letter-spacing: 1px;
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--card-bg);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 2px 0 var(--ink);
}

.close-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 var(--ink);
}

.close-btn:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

.drawer-tools {
  padding: 12px 20px;
  border-bottom: 2px solid var(--ink-light);
  flex-shrink: 0;
}

.clear-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: var(--card-bg);
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 2px 0 var(--ink);
}

.clear-btn:hover {
  border-color: var(--coral);
  transform: translateY(-2px);
  box-shadow: 0 4px 0 var(--ink);
}

.clear-btn:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

.empty-drawer {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  gap: 8px;
  color: var(--ink-light);
  font-family: var(--font-body);
  font-size: 17px;
}

.empty-drawer-icon {
  font-size: 56px;
  margin-bottom: 12px;
  opacity: 0.6;
}

.empty-sub {
  font-size: 14px;
  opacity: 0.5;
}

.records-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
}

.record-card {
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink-light);
  border-radius: var(--radius-card);
  margin-bottom: 10px;
  overflow: hidden;
  transition: box-shadow 0.15s ease;
  box-shadow: var(--shadow-soft);
}

.record-card:hover {
  box-shadow: var(--shadow-chunky);
}

.record-main {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  cursor: pointer;
  user-select: none;
}

.record-time {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--ink-light);
  opacity: 0.7;
  flex-shrink: 0;
  white-space: nowrap;
}

.record-result {
  font-family: var(--font-result);
  font-size: 16px;
  color: var(--coral);
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-del {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: transparent;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  transition: all 0.15s ease;
  flex-shrink: 0;
}

.record-card:hover .record-del {
  opacity: 1;
}

.record-del:hover {
  background: rgba(255, 107, 107, 0.12);
  transform: scale(1.2);
}

.record-detail {
  border-top: 2px solid #E8E0D0;
  padding: 10px 14px 14px;
}

.detail-label {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--ink-light);
  margin-bottom: 8px;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.detail-tag {
  padding: 5px 12px;
  background: var(--cream);
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--ink);
}

.detail-tag small {
  color: var(--ink-light);
  opacity: 0.6;
  margin-left: 2px;
  font-family: var(--font-result);
  font-size: 11px;
}

.detail-tag.winner {
  border-color: var(--coral);
  background: #FFF0F0;
  color: var(--coral);
}

.detail-tag.winner small {
  color: var(--coral);
  opacity: 0.7;
}

/* Drawer transitions */
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-active .drawer {
  animation: slideInRight 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.drawer-leave-active .drawer {
  animation: slideOutRight 0.25s ease forwards;
}

/* Expand transition */
.expand-enter-active,
.expand-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}
.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 200px;
}
</style>
