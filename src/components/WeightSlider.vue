<script setup>
const props = defineProps({
  value: { type: Number, default: 1 },
  disabled: Boolean,
})

const emit = defineEmits(['update'])

function handleInput(e) {
  emit('update', Number(e.target.value))
}
</script>

<template>
  <div class="weight-slider">
    <span class="weight-icon" :class="{ 'weight-hot': value >= 7 }">
      {{ value >= 7 ? '🔥' : value >= 4 ? '⭐' : '🌱' }}
    </span>
    <div class="bar-track">
      <div
        class="bar-fill"
        :class="{ 'bar-hot': value >= 7, 'bar-warm': value >= 4 && value < 7 }"
        :style="{ width: (value / 10) * 100 + '%' }"
      />
    </div>
    <input
      type="range"
      min="1"
      max="10"
      step="1"
      :value="value"
      :disabled="disabled"
      class="chunky-range"
      @input="handleInput"
      title="调整权重"
    />
    <span class="weight-num" :class="{ 'weight-hot': value >= 7 }">{{ value }}</span>
  </div>
</template>

<style scoped>
.weight-slider {
  display: flex;
  align-items: center;
  gap: 6px;
}

.weight-icon {
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
}

.bar-track {
  width: 40px;
  height: 10px;
  background: #E8E0D0;
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  overflow: hidden;
  flex-shrink: 0;
}

.bar-fill {
  height: 100%;
  background: var(--teal);
  border-radius: var(--radius-round);
  transition: width 0.2s ease, background 0.2s ease;
}

.bar-fill.bar-warm {
  background: var(--sunny);
}

.bar-fill.bar-hot {
  background: var(--coral);
}

.chunky-range {
  width: 52px;
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: #E8E0D0;
  border: 2px solid var(--ink-light);
  border-radius: var(--radius-round);
  outline: none;
  cursor: pointer;
  flex-shrink: 0;
}

.chunky-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 3px solid var(--ink);
  cursor: pointer;
  box-shadow: 0 2px 0 var(--ink);
  transition: transform 0.1s ease;
}

.chunky-range::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

.chunky-range::-webkit-slider-thumb:active {
  transform: scale(0.9);
}

.chunky-range::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 3px solid var(--ink);
  cursor: pointer;
  box-shadow: 0 2px 0 var(--ink);
}

.chunky-range:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.weight-num {
  font-family: var(--font-result);
  font-size: 15px;
  color: var(--teal-dark);
  min-width: 18px;
  text-align: center;
  flex-shrink: 0;
}

.weight-num.weight-hot {
  color: var(--coral);
}
</style>
