export function useSound() {
  let ctx = null

  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
    }
    if (ctx.state === 'suspended') {
      ctx.resume()
    }
    return ctx
  }

  /** Short tick — played during the rolling animation */
  function playTick() {
    try {
      const c = getCtx()
      const now = c.currentTime

      // Quick sine blip with randomized pitch
      const osc = c.createOscillator()
      const gain = c.createGain()
      osc.connect(gain)
      gain.connect(c.destination)

      osc.type = 'sine'
      osc.frequency.value = 700 + Math.random() * 500
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)

      osc.start(now)
      osc.stop(now + 0.04)
    } catch {
      /* audio not available */
    }
  }

  /** Celebration jingle — played when the result is revealed */
  function playResult() {
    try {
      const c = getCtx()
      const now = c.currentTime
      const notes = [523, 659, 784, 1047] // C5 E5 G5 C6

      notes.forEach((freq, i) => {
        const osc = c.createOscillator()
        const gain = c.createGain()
        osc.connect(gain)
        gain.connect(c.destination)

        osc.type = 'sine'
        osc.frequency.value = freq
        const t = now + i * 0.1
        gain.gain.setValueAtTime(0.12, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28)

        osc.start(t)
        osc.stop(t + 0.28)
      })
    } catch {
      /* audio not available */
    }
  }

  return { playTick, playResult }
}
