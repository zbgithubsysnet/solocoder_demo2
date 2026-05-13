<template>
  <Transition name="modal">
    <div v-if="visible" class="modal-overlay">
      <div class="modal-content">
        <h1 class="game-over-title">💀 游戏结束 💀</h1>
        <div class="final-stats">
          <div class="stat-row">
            <span class="stat-label">最终等级</span>
            <span class="stat-value level">{{ level }}</span>
          </div>
        </div>
        <button class="restart-btn" @click="$emit('restart')">
          再来一局
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean
  level: number
}>()

defineEmits<{
  restart: []
}>()
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: linear-gradient(180deg, #3a1a1a 0%, #1a0a0a 100%);
  border: 3px solid #FF4444;
  border-radius: 16px;
  padding: 60px 80px;
  text-align: center;
  box-shadow: 0 0 40px rgba(255, 68, 68, 0.3);
}

.game-over-title {
  font-size: 56px;
  color: #FF4444;
  margin: 0 0 40px 0;
  text-shadow: 0 0 20px rgba(255, 68, 68, 0.8);
  font-family: 'Courier New', monospace;
}

.final-stats {
  margin-bottom: 40px;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid #442222;
}

.stat-label {
  color: #aaa;
  font-size: 18px;
  font-family: 'Courier New', monospace;
}

.stat-value {
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  font-family: 'Courier New', monospace;
}

.stat-value.level {
  color: #FFD700;
}

.restart-btn {
  background: linear-gradient(180deg, #FF4444 0%, #CC0000 100%);
  border: none;
  border-radius: 8px;
  padding: 18px 60px;
  font-size: 20px;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  transition: all 0.3s ease;
  box-shadow: 0 4px 0 #660000;
}

.restart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #660000;
}

.restart-btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #660000;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9);
}
</style>
