import { ref, watch } from 'vue'

const STORAGE_KEY = 'random-decider-history'
const MAX_RECORDS = 50

export function useHistory() {
  const records = ref(loadRecords())

  function loadRecords() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  function saveRecords() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records.value))
  }

  watch(records, saveRecords, { deep: true })

  function addRecord(record) {
    records.value.unshift({
      id: Date.now(),
      options: record.options,
      result: record.result,
      probability: record.probability,
      timestamp: Date.now(),
    })
    if (records.value.length > MAX_RECORDS) {
      records.value = records.value.slice(0, MAX_RECORDS)
    }
  }

  function deleteRecord(id) {
    const idx = records.value.findIndex((r) => r.id === id)
    if (idx !== -1) records.value.splice(idx, 1)
  }

  function clearAll() {
    records.value = []
  }

  return { records, addRecord, deleteRecord, clearAll }
}
