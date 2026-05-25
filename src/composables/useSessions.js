import { ref, watch } from 'vue'

const STORAGE_KEY = 'random-decider-sessions'

export function useSessions() {
  const sessions = ref(load())

  function load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.value))
  }

  watch(sessions, persist, { deep: true })

  function save(id, name, options) {
    const data = {
      id,
      name: name || '未命名决策',
      options: JSON.parse(JSON.stringify(options)),
      createdAt: Date.now(),
    }
    const idx = sessions.value.findIndex((s) => s.id === id)
    if (idx >= 0) {
      sessions.value[idx] = data
    } else {
      sessions.value.unshift(data)
    }
  }

  function remove(id) {
    const idx = sessions.value.findIndex((s) => s.id === id)
    if (idx >= 0) sessions.value.splice(idx, 1)
  }

  return { sessions, save, remove }
}
