<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
import debounce from 'lodash/debounce';
import { useConfig } from '../main';
import { getAudioController } from '../utils/audioController';

const cfg = useConfig();
const audioController = getAudioController();

// Reactive state
const speed = ref(cfg.speed);
const pitchLinked = ref(cfg.pitchLinked);
const isReady = ref(false);

// Check if audio is ready
onMounted(() => {
  const checkReady = setInterval(() => {
    if (audioController.isReady()) {
      isReady.value = true;

      // Apply saved settings
      audioController.setSpeed(cfg.speed);
      audioController.setPreservePitch(!cfg.pitchLinked);

      clearInterval(checkReady);
    }
  }, 500);

  // Clear interval after 10 seconds to prevent infinite checking
  setTimeout(() => clearInterval(checkReady), 10000);
});

// Debounced save functions to prevent excessive I/O
// Performance optimization: Debouncing saves prevents writing to disk/storage
// on every single slider movement event.
const saveSpeedConfig = debounce((newSpeed: number) => {
  cfg.speed = newSpeed;
}, 1000);

const savePitchConfig = debounce((newValue: boolean) => {
  cfg.pitchLinked = newValue;
}, 1000);

// Flush pending saves when component unmounts to ensure data is not lost
onUnmounted(() => {
  saveSpeedConfig.flush();
  savePitchConfig.flush();
});

// Watch for speed changes
watch(speed, (newSpeed) => {
  // Update audio immediately for responsiveness
  audioController.setSpeed(newSpeed);
  // Debounce config persistence
  saveSpeedConfig(newSpeed);
});

// Watch for pitch linked changes
watch(pitchLinked, (newValue) => {
  // Update audio immediately for responsiveness
  // When pitchLinked is true, pitch changes with speed (preservesPitch = false)
  // When pitchLinked is false, pitch stays same (preservesPitch = true)
  audioController.setPreservePitch(!newValue);
  // Debounce config persistence
  savePitchConfig(newValue);
});

// Reset to defaults
const reset = () => {
  // Cancel any pending debounced saves so they don't overwrite our reset
  saveSpeedConfig.cancel();
  savePitchConfig.cancel();

  // Reset values
  speed.value = 1.0;
  pitchLinked.value = false;

  // Force immediate config update
  cfg.speed = 1.0;
  cfg.pitchLinked = false;

  // Reset audio controller
  audioController.reset();
};

// Computed values for display
const speedPercentage = computed(() => Math.round(speed.value * 100));
const pitchInfo = computed(() => {
  if (pitchLinked.value) {
    const semitones = 12 * Math.log2(speed.value);
    return `${semitones > 0 ? '+' : ''}${semitones.toFixed(1)} semitones`;
  }
  return 'Normal';
});
</script>

<template>
  <div class="speed-pitch-control q-px-lg plugin-base">
    <div class="control-header">
      <h3 class="control-title">Speed & Pitch Controller</h3>
      <button class="reset-btn" @click="reset" :disabled="!isReady">
        Reset
      </button>
    </div>

    <div v-if="!isReady" class="status-message">
      Waiting for audio player...
    </div>

    <div v-else class="controls">
      <!-- Speed Control -->
      <div class="control-group">
        <div class="control-label">
          <span>Speed</span>
          <span class="control-value">{{ speedPercentage }}%</span>
        </div>
        <div class="slider-container">
          <input
            type="range"
            v-model.number="speed"
            min="0.25"
            max="2.0"
            step="0.05"
            class="slider"
          />
          <div class="slider-markers">
            <span>0.25x</span>
            <span>0.5x</span>
            <span>1.0x</span>
            <span>1.5x</span>
            <span>2.0x</span>
          </div>
        </div>
      </div>

      <!-- Pitch Control -->
      <div class="control-group">
        <div class="control-label">
          <span>Pitch</span>
          <span class="control-value">{{ pitchInfo }}</span>
        </div>
        <div class="pitch-toggle">
          <label class="toggle-label">
            <input type="checkbox" v-model="pitchLinked" class="toggle-checkbox" />
            <span class="toggle-text">
              {{ pitchLinked ? 'Linked to Speed' : 'Independent' }}
            </span>
          </label>
          <div class="pitch-description">
            {{ pitchLinked
              ? 'Pitch changes automatically with speed'
              : 'Pitch remains at normal level'
            }}
          </div>
        </div>
      </div>

      <!-- Info Section -->
      <div class="info-section">
        <div class="info-item">
          <strong>Current Settings:</strong>
        </div>
        <div class="info-item">
          Speed: {{ speed.toFixed(2) }}x
        </div>
        <div class="info-item">
          Pitch Mode: {{ pitchLinked ? 'Variable' : 'Preserved' }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.speed-pitch-control {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.control-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.control-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary, #fff);
}

.reset-btn {
  padding: 8px 16px;
  background: var(--button-bg, #333);
  color: var(--text-primary, #fff);
  border: 1px solid var(--border-color, #555);
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
}

.reset-btn:hover:not(:disabled) {
  background: var(--button-bg-hover, #444);
  border-color: var(--border-color-hover, #666);
}

.reset-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status-message {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary, #aaa);
  font-size: 1rem;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.control-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-primary, #fff);
}

.control-value {
  font-weight: 600;
  color: var(--accent-color, #ff4757);
  font-size: 1.1rem;
}

.slider-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.slider {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: var(--slider-bg, #333);
  outline: none;
  -webkit-appearance: none;
  cursor: pointer;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--accent-color, #ff4757);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--accent-color, #ff4757);
  cursor: pointer;
  border: none;
  transition: transform 0.2s ease;
}

.slider::-moz-range-thumb:hover {
  transform: scale(1.2);
}

.slider-markers {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--text-secondary, #888);
  padding: 0 4px;
}

.pitch-toggle {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: var(--control-bg, rgba(255, 255, 255, 0.05));
  border-radius: 8px;
  border: 1px solid var(--border-color, #333);
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 1rem;
}

.toggle-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: var(--accent-color, #ff4757);
}

.toggle-text {
  font-weight: 500;
  color: var(--text-primary, #fff);
}

.pitch-description {
  font-size: 0.85rem;
  color: var(--text-secondary, #aaa);
  margin-left: 32px;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: var(--info-bg, rgba(255, 255, 255, 0.03));
  border-radius: 8px;
  border: 1px solid var(--border-color, #333);
}

.info-item {
  font-size: 0.9rem;
  color: var(--text-secondary, #ccc);
}

.info-item strong {
  color: var(--text-primary, #fff);
}

/* Responsive design */
@media (max-width: 600px) {
  .speed-pitch-control {
    padding: 16px;
  }

  .control-title {
    font-size: 1.25rem;
  }

  .control-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
