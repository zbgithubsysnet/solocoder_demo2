<template>
  <Transition name="modal">
    <div v-if="visible" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h1 class="level-up-title">🎉 升级！🎉</h1>
          <p class="level-up-subtitle">选择一项技能来强化你的角色</p>
        </div>
        
        <div class="skill-grid">
          <div 
            v-for="skill in skills" 
            :key="skill.id"
            class="skill-card"
            @click="selectSkill(skill)"
          >
            <div class="skill-icon">
              {{ getSkillIcon(skill.id) }}
            </div>
            <h3 class="skill-name">{{ skill.name }}</h3>
            <p class="skill-desc">{{ skill.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { Skill } from '../types/game'

defineProps<{
  visible: boolean
  skills: Skill[]
}>()

const emit = defineEmits<{
  select: [skill: Skill]
}>()

const selectSkill = (skill: Skill) => {
  emit('select', skill)
}

const getSkillIcon = (id: string): string => {
  const icons: Record<string, string> = {
    health_boost: '❤️',
    damage_boost: '⚔️',
    speed_boost: '🏃',
    fire_rate: '🔥',
    bullet_speed: '💨',
    bullet_size: '🔮',
    multi_shot: '🌀',
    health_regen: '✨'
  }
  return icons[id] || '⭐'
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
  border: 3px solid #FFD700;
  border-radius: 16px;
  padding: 40px;
  max-width: 900px;
  width: 90%;
  box-shadow: 0 0 40px rgba(255, 215, 0, 0.3);
}

.modal-header {
  text-align: center;
  margin-bottom: 40px;
}

.level-up-title {
  font-size: 48px;
  color: #FFD700;
  margin: 0 0 10px 0;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
  font-family: 'Courier New', monospace;
  animation: pulse 1s ease-in-out infinite;
}

.level-up-subtitle {
  color: #aaa;
  font-size: 18px;
  margin: 0;
  font-family: 'Courier New', monospace;
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.skill-card {
  background: linear-gradient(180deg, #3a3a5a 0%, #2a2a4a 100%);
  border: 2px solid #4a4a6a;
  border-radius: 12px;
  padding: 30px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-8px);
  border-color: #FFD700;
  box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
  background: linear-gradient(180deg, #4a4a6a 0%, #3a3a5a 100%);
}

.skill-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.skill-name {
  color: #fff;
  font-size: 20px;
  margin: 0 0 10px 0;
  font-family: 'Courier New', monospace;
}

.skill-desc {
  color: #aaa;
  font-size: 14px;
  margin: 0;
  line-height: 1.5;
  font-family: 'Courier New', monospace;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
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
