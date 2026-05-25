import { ref } from 'vue'

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function useRandom(options) {
  const isRolling = ref(false)
  const result = ref(null)
  const highlightedId = ref(null)
  const celebrationId = ref(null)

  function weightedRandom() {
    const opts = options.value
    if (!opts.length) return null
    const totalWeight = opts.reduce((sum, o) => sum + o.weight, 0)
    let rand = Math.random() * totalWeight
    for (const opt of opts) {
      rand -= opt.weight
      if (rand <= 0) return opt
    }
    return opts[opts.length - 1]
  }

  async function startRoll() {
    if (isRolling.value || !options.value.length) return null

    isRolling.value = true
    result.value = null
    celebrationId.value = null

    const opts = options.value
    const totalDuration = 1000 + Math.random() * 1200
    const startTime = Date.now()
    let lastIdx = -1

    while (Date.now() - startTime < totalDuration) {
      const elapsed = Date.now() - startTime
      const progress = elapsed / totalDuration
      const interval = 80 + progress * 350

      let idx
      do {
        idx = Math.floor(Math.random() * opts.length)
      } while (idx === lastIdx && opts.length > 1)

      highlightedId.value = opts[idx].id
      lastIdx = idx
      await sleep(interval)
    }

    const selected = weightedRandom()
    if (selected) {
      const totalWeight = opts.reduce((sum, o) => sum + o.weight, 0)
      result.value = {
        ...selected,
        probability: totalWeight > 0 ? selected.weight / totalWeight : 0,
      }
      highlightedId.value = selected.id
      celebrationId.value = selected.id
    }

    isRolling.value = false
    return result.value
  }

  function resetResult() {
    result.value = null
    highlightedId.value = null
    celebrationId.value = null
  }

  return {
    isRolling,
    result,
    highlightedId,
    celebrationId,
    startRoll,
    resetResult,
  }
}
