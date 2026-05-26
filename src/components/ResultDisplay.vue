<script setup>
import { computed } from 'vue'

const props = defineProps({
  result: Object,
  visible: Boolean,
  showParticles: Boolean,
})

const emit = defineEmits(['dismiss'])

const particles = computed(() => {
  if (!props.visible) return []
  const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#FF8CC8', '#A66CFF', '#FF9F43', '#4ECDC4']
  return Array.from({ length: 36 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    x: (Math.random() - 0.5) * 400,
    y: -(60 + Math.random() * 220),
    rot: Math.random() * 720,
    delay: Math.random() * 0.5,
    duration: 0.8 + Math.random() * 0.8,
    size: 5 + Math.random() * 10,
    shape: i % 3 === 0 ? '50%' : i % 3 === 1 ? '2px' : '0',
  }))
})

const loveMessages = [
  '宝宝记得按时吃饭',
  '宝宝俺想你了',
  '老婆老婆木啊',
  '永远喜欢小宝宝',
  '宝宝少打点游戏',
  '有没有想我呀',
  '当你看到这句话的时候，我已经想你一千遍了',
  '给你一榔头',
  '926',
  '要亲亲',
]

const randomMessage = computed(() => {
  if (!props.visible) return ''
  return loveMessages[Math.floor(Math.random() * loveMessages.length)]
})

function formatProb(prob) {
  return (prob * 100).toFixed(1) + '%'
}

function onBackdropClick() {
  emit('dismiss')
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    emit('dismiss')
  }
}

// Bind escape key when component mounts
import { onMounted, onUnmounted } from 'vue'
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="overlay">
    <div v-if="visible && result" class="result-overlay" @click.self="onBackdropClick">
      <!-- Decorative floating stars -->
      <span class="deco-star tl">⭐</span>
      <span class="deco-star tr">✨</span>
      <span class="deco-star bl">💫</span>
      <span class="deco-star br">🌟</span>

      <div class="result-card" @click="onBackdropClick">
        <p class="result-label">🎯 命运选择了</p>
        <h2 class="result-name">{{ result.name }}</h2>
        <p class="love-message">{{ randomMessage }}</p>
        <div class="result-prob">
          <span class="prob-label">被选中概率</span>
          <span class="prob-value">{{ formatProb(result.probability) }}</span>
        </div>
        <p class="dismiss-hint">点击任意位置关闭</p>
      </div>

      <!-- Confetti -->
      <div v-if="showParticles" class="confetti-box">
        <span
          v-for="p in particles"
          :key="p.id"
          class="confetti-piece"
          :style="{
            background: p.color,
            width: p.size + 'px',
            height: p.size + 'px',
            borderRadius: p.shape,
            '--x': p.x + 'px',
            '--y': p.y + 'px',
            '--r': p.rot + 'deg',
            animationDelay: p.delay + 's',
            animationDuration: p.duration + 's',
          }"
        />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.result-overlay {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(45, 27, 0, 0.5);
  animation: fadeIn 0.25s ease;
  cursor: pointer;
}

.deco-star {
  position: fixed;
  font-size: 26px;
  z-index: 302;
  pointer-events: none;
  animation: float 3s ease-in-out infinite;
}

.deco-star.tl { top: 8%; left: 10%; animation-delay: 0s; }
.deco-star.tr { top: 8%; right: 10%; animation-delay: 0.8s; }
.deco-star.bl { bottom: 8%; left: 10%; animation-delay: 1.6s; }
.deco-star.br { bottom: 8%; right: 10%; animation-delay: 2.4s; }

.result-card {
  background: var(--card-bg);
  border: var(--border-thick) solid var(--ink);
  border-radius: var(--radius-card);
  padding: 40px 48px;
  text-align: center;
  animation: bounce-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: var(--shadow-big), 0 0 40px rgba(255, 107, 107, 0.15);
  position: relative;
  z-index: 301;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  cursor: default;
}

.result-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 217, 61, 0.08) 0%, rgba(255, 107, 107, 0.08) 100%);
  pointer-events: none;
}

.result-label {
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--ink-light);
  margin-bottom: 14px;
  position: relative;
}

.result-name {
  font-family: var(--font-result);
  font-size: 44px;
  color: var(--coral);
  margin-bottom: 16px;
  line-height: 1.15;
  word-break: break-word;
  position: relative;
  text-shadow: 2px 2px 0 rgba(255, 107, 107, 0.15);
}

.love-message {
  font-family: var(--font-body);
  font-size: 20px;
  color: var(--pink);
  margin-bottom: 20px;
  position: relative;
  padding: 6px 16px;
  display: inline-block;
  background: rgba(255, 140, 200, 0.08);
  border-radius: var(--radius-round);
  line-height: 1.4;
}

.result-prob {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--cream);
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  padding: 6px 18px;
  position: relative;
  margin-bottom: 20px;
}

.prob-label {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--ink-light);
}

.prob-value {
  font-family: var(--font-result);
  font-size: 18px;
  color: var(--coral);
}

.dismiss-hint {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--ink-light);
  opacity: 0.4;
  position: relative;
  margin-top: 4px;
}

/* Confetti */
.confetti-box {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: visible;
  z-index: 299;
}

.confetti-piece {
  position: absolute;
  top: 50%;
  left: 50%;
  animation: confettiBurst ease-out forwards;
}

/* Overlay transition */
.overlay-enter-active {
  transition: opacity 0.25s ease;
}
.overlay-leave-active {
  transition: opacity 0.15s ease;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .result-card {
    padding: 28px 24px;
  }
  .result-name {
    font-size: 32px;
  }
  .deco-star {
    font-size: 20px;
  }
  .deco-star.tl { top: 5%; left: 5%; }
  .deco-star.tr { top: 5%; right: 5%; }
  .deco-star.bl { bottom: 5%; left: 5%; }
  .deco-star.br { bottom: 5%; right: 5%; }
}
</style>
