<template>
  <div class="game-hud">
    <div class="hud-left">
      <div class="stat-box level-box">
        <span class="stat-label">等级</span>
        <span class="stat-value">{{ stats.level }}</span>
      </div>
      
      <div class="bar-container health-bar">
        <div class="bar-label">
          <span>生命值</span>
          <span>{{ Math.ceil(stats.health) }} / {{ stats.maxHealth }}</span>
        </div>
        <div class="bar-bg">
          <div 
            class="bar-fill health-fill" 
            :style="{ width: healthPercent + '%' }"
          ></div>
        </div>
      </div>

      <div class="bar-container exp-bar">
        <div class="bar-label">
          <span>经验值</span>
          <span>{{ Math.ceil(stats.experience) }} / {{ stats.experienceToLevel }}</span>
        </div>
        <div class="bar-bg">
          <div 
            class="bar-fill exp-fill" 
            :style="{ width: expPercent + '%' }"
          ></div>
        </div>
      </div>
    </div>

    <div class="hud-right">
      <div class="stat-box damage-box">
        <span class="stat-icon">⚔️</span>
        <span class="stat-value">{{ stats.damage }}</span>
      </div>
      <div class="stat-box speed-box">
        <span class="stat-icon">🏃</span>
        <span class="stat-value">{{ stats.speed }}</span>
      </div>
      <div class="stat-box fire-rate-box">
        <span class="stat-icon">🔫</span>
        <span class="stat-value">{{ (1000 / stats.fireRate).toFixed(1) }}/s</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PlayerStatsData } from '../game/Player'

const props = defineProps<{
  stats: PlayerStatsData
}>()

const healthPercent = computed(() => {
  return (props.stats.health / props.stats.maxHealth) * 100
})

const expPercent = computed(() => {
  return (props.stats.experience / props.stats.experienceToLevel) * 100
})
</script>

<style scoped>
.game-hud {
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 30px;
  pointer-events: none;
  font-family: 'Courier New', monospace;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.hud-left {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}

.hud-right {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-end;
}

.stat-box {
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid #4a4a4a;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 4px;
}

.level-box {
  border-color: #FFD700;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(0, 0, 0, 0.7));
}

.stat-label {
  color: #888;
  font-size: 14px;
}

.stat-value {
  color: #fff;
  font-size: 20px;
  font-weight: bold;
}

.stat-icon {
  font-size: 18px;
}

.bar-container {
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid #4a4a4a;
  padding: 8px 12px;
  border-radius: 4px;
  min-width: 250px;
}

.bar-label {
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-size: 12px;
  margin-bottom: 4px;
}

.bar-bg {
  height: 16px;
  background: #333;
  border-radius: 2px;
  overflow: hidden;
  border: 1px solid #555;
}

.bar-fill {
  height: 100%;
  transition: width 0.2s ease;
}

.health-fill {
  background: linear-gradient(180deg, #ff4444 0%, #cc0000 100%);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
}

.exp-fill {
  background: linear-gradient(180deg, #00BFFF 0%, #1E90FF 100%);
  box-shadow: 0 0 10px rgba(0, 191, 255, 0.5);
}
</style>
