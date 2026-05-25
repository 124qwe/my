<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useOptions } from './composables/useOptions'
import { useRandom } from './composables/useRandom'
import { useHistory } from './composables/useHistory'
import { useSessions } from './composables/useSessions'
import { useSound } from './composables/useSound'
import Header from './components/Header.vue'
import OptionInput from './components/OptionInput.vue'
import OptionList from './components/OptionList.vue'
import RandomButton from './components/RandomButton.vue'
import ResultDisplay from './components/ResultDisplay.vue'
import HistoryDrawer from './components/HistoryDrawer.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'
import SessionSidebar from './components/SessionSidebar.vue'

const { options, addOption, removeOption, updateOption, clearAll, loadSampleData } = useOptions()
const { isRolling, result, highlightedId, celebrationId, startRoll, resetResult } = useRandom(options)
const { records, addRecord, deleteRecord, clearAll: clearHistory } = useHistory()
const { sessions, save: saveSession, remove: removeSession } = useSessions()

const sessionName = ref('')
const currentSessionId = ref(null)
const showSidebar = ref(false)

const showHistory = ref(false)
const confirmDialog = ref({ show: false, title: '', message: '', onConfirm: () => {} })
const showParticles = ref(false)

// --- Sound effects ---
const { playTick, playResult } = useSound()

// Play tick each time highlightedId changes during rolling
watch(highlightedId, (id) => {
  if (isRolling.value && id !== null) playTick()
})

// Play celebration when result appears
watch(result, (val) => {
  if (val) playResult()
})

// --- Random ---
async function handleRandom() {
  if (options.value.length === 0 || isRolling.value) return

  if (result.value) {
    resetResult()
    await new Promise((r) => setTimeout(r, 250))
  }

  const selected = await startRoll()
  if (selected) {
    addRecord({
      options: options.value.map((o) => ({ name: o.name, weight: o.weight })),
      result: selected.name,
      probability: selected.probability,
    })
    showParticles.value = true
    setTimeout(() => { showParticles.value = false }, 2000)
  }
}

function handleDismissResult() {
  resetResult()
  showParticles.value = false
}

// --- Session management ---
function handleSaveSession() {
  if (options.value.length === 0) {
    // Flash the name input or show a hint
    return
  }
  const name = sessionName.value.trim() || '未命名决策'
  sessionName.value = name
  const id = currentSessionId.value || Date.now()
  currentSessionId.value = id
  saveSession(id, name, options.value)
}

function handleLoadSession(session) {
  resetResult()
  sessionName.value = session.name
  clearAll()
  // Restore options with their original weights
  for (const opt of session.options) {
    addOption(opt.name, opt.weight)
  }
  currentSessionId.value = session.id
  showSidebar.value = false
}

function handleDeleteSession(id) {
  removeSession(id)
  if (currentSessionId.value === id) {
    currentSessionId.value = null
  }
}

function handleNewSession() {
  if (options.value.length === 0) {
    sessionName.value = ''
    currentSessionId.value = null
    return
  }
  confirmDialog.value = {
    show: true,
    title: '新建决策',
    message: '当前未保存的内容将丢失，确定要新建吗？',
    onConfirm: () => {
      clearAll()
      sessionName.value = ''
      currentSessionId.value = null
      resetResult()
      confirmDialog.value.show = false
    },
  }
}

// --- Confirm dialogs ---
function confirmClearAll() {
  confirmDialog.value = {
    show: true,
    title: '清空所有选项',
    message: '确定要删除所有选项吗？此操作不可恢复。',
    onConfirm: () => {
      clearAll()
      confirmDialog.value.show = false
    },
  }
}

function confirmClearHistory() {
  confirmDialog.value = {
    show: true,
    title: '清空历史记录',
    message: '确定要清空所有历史记录吗？此操作不可恢复。',
    onConfirm: () => {
      clearHistory()
      confirmDialog.value.show = false
    },
  }
}

// --- Keyboard shortcut ---
function handleKeydown(e) {
  if (showHistory.value || result.value || showSidebar.value) return
  const tag = e.target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'SELECT') return
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault()
    handleRandom()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <!-- Background floating decorations -->
  <div class="bg-deco" aria-hidden="true">
    <span class="floatie" style="top: 12%; left: 3%; animation-delay: 0s;">⭐</span>
    <span class="floatie" style="top: 30%; right: 3%; animation-delay: 1.2s;">🌈</span>
    <span class="floatie" style="top: 55%; left: 1%; animation-delay: 0.6s;">🎯</span>
    <span class="floatie" style="top: 75%; right: 5%; animation-delay: 2s;">✨</span>
    <span class="floatie" style="bottom: 15%; left: 5%; animation-delay: 1.8s;">💫</span>
  </div>

  <Header :show-history="showHistory" @toggle-history="showHistory = !showHistory" />

  <div class="app-body">
    <!-- Left sidebar (desktop) + mobile overlay -->
    <SessionSidebar
      :sessions="sessions"
      :active-id="currentSessionId"
      :open="showSidebar"
      @select="handleLoadSession"
      @delete="handleDeleteSession"
      @close="showSidebar = false"
    />

    <!-- Main content -->
    <main class="main-content">
      <!-- Session bar -->
      <div class="session-bar">
        <button class="sidebar-toggle" @click="showSidebar = !showSidebar" title="保存的决策">
          📁
        </button>
        <span class="session-bar-icon">📋</span>
        <input
          v-model="sessionName"
          class="session-name-input"
          placeholder="为这次决策命名..."
          maxlength="30"
        />
        <button class="session-btn save" @click="handleSaveSession" title="保存当前决策">
          💾 保存
        </button>
        <button class="session-btn new" @click="handleNewSession" title="新建决策">
          🆕 新建
        </button>
      </div>

      <OptionInput :disabled="isRolling" @add="addOption" />

      <OptionList
        :options="options"
        :highlighted-id="highlightedId"
        :celebration-id="celebrationId"
        :disabled="isRolling"
        @delete-option="removeOption"
        @update-option="updateOption"
        @clear-all="confirmClearAll"
        @load-sample="loadSampleData"
      />

      <RandomButton
        :disabled="options.length === 0"
        :is-rolling="isRolling"
        @click="handleRandom"
      />
    </main>
  </div>

  <!-- Overlays -->
  <ResultDisplay
    :result="result"
    :visible="!!result && !isRolling"
    :show-particles="showParticles"
    @dismiss="handleDismissResult"
  />

  <HistoryDrawer
    :visible="showHistory"
    :records="records"
    @close="showHistory = false"
    @delete-record="deleteRecord"
    @clear-history="confirmClearHistory"
  />

  <ConfirmDialog
    :visible="confirmDialog.show"
    :title="confirmDialog.title"
    :message="confirmDialog.message"
    @confirm="confirmDialog.onConfirm"
    @cancel="confirmDialog.show = false"
  />
</template>

<style scoped>
.bg-deco {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.floatie {
  position: absolute;
  font-size: 22px;
  opacity: 0.18;
  animation: float 4s ease-in-out infinite;
}

.app-body {
  display: flex;
  gap: 20px;
  flex: 1;
  position: relative;
  z-index: 1;
  padding-top: 20px;
}

.main-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Session bar */
.session-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-card);
  padding: 10px 14px;
  box-shadow: var(--shadow-soft);
}

.sidebar-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 2px solid var(--ink);
  border-radius: 10px;
  background: var(--cream);
  font-size: 18px;
  cursor: pointer;
  transition: all 0.12s ease;
  flex-shrink: 0;
}

.sidebar-toggle:hover {
  background: var(--card-bg);
  transform: scale(1.05);
}

.session-bar-icon {
  font-size: 20px;
  flex-shrink: 0;
  line-height: 1;
}

.session-name-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--ink);
  padding: 4px 6px;
}

.session-name-input::placeholder {
  color: var(--ink-light);
  opacity: 0.4;
}

.session-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  border: 2px solid var(--ink);
  border-radius: var(--radius-round);
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.12s ease;
  box-shadow: 0 2px 0 var(--ink);
  line-height: 1;
  flex-shrink: 0;
}

.session-btn.save {
  background: var(--teal);
  color: white;
}

.session-btn.save:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 var(--ink);
}

.session-btn.save:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

.session-btn.new {
  background: var(--card-bg);
  color: var(--ink);
}

.session-btn.new:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 0 var(--ink);
  border-color: var(--sunny);
}

.session-btn.new:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--ink);
}

@media (max-width: 820px) {
  .sidebar-toggle {
    display: flex;
  }

  .app-body {
    gap: 0;
  }

  .main-content {
    gap: 18px;
  }

  .session-btn span {
    display: none;
  }
}

@media (max-width: 480px) {
  .session-bar {
    padding: 8px 10px;
  }

  .session-name-input {
    font-size: 16px;
  }
}
</style>
