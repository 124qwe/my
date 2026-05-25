import { ref, watch } from 'vue'

const STORAGE_KEY = 'random-decider-options'

export function useOptions() {
  const options = ref(loadOptions())

  function loadOptions() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  function saveOptions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(options.value))
  }

  watch(options, saveOptions, { deep: true })

  function addOption(name, weight = 1) {
    const trimmed = name.trim()
    if (!trimmed) return false
    options.value.push({
      id: Date.now() + Math.random(),
      name: trimmed,
      weight: Math.max(1, Math.min(10, weight)),
    })
    return true
  }

  function removeOption(id) {
    const idx = options.value.findIndex((o) => o.id === id)
    if (idx !== -1) options.value.splice(idx, 1)
  }

  function updateOption(id, data) {
    const opt = options.value.find((o) => o.id === id)
    if (opt) Object.assign(opt, data)
  }

  function clearAll() {
    options.value = []
  }

  function loadSampleData() {
    const now = Date.now()
    options.value = [
      { id: now + 1, name: '火锅', weight: 3 },
      { id: now + 2, name: '烧烤', weight: 2 },
      { id: now + 3, name: '日料', weight: 2 },
      { id: now + 4, name: '川菜', weight: 4 },
      { id: now + 5, name: '粤菜', weight: 1 },
      { id: now + 6, name: '西餐', weight: 2 },
      { id: now + 7, name: '麻辣烫', weight: 3 },
    ]
  }

  return {
    options,
    addOption,
    removeOption,
    updateOption,
    clearAll,
    loadSampleData,
  }
}
