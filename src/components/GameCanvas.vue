<template>
  <div class="game-container">
    <canvas ref="canvasRef" class="game-canvas"></canvas>
    
    <StartMenu 
      v-if="gameState === 'menu'" 
      @start="startGame" 
    />
    
    <GameHUD 
      v-if="gameState !== 'menu'" 
      :stats="playerStats" 
    />
    
    <LevelUpModal
      :visible="gameState === 'levelUp'"
      :skills="levelUpSkills"
      @select="selectSkill"
    />

    <GameOverModal
      :visible="gameState === 'gameOver'"
      :level="playerStats.level"
      @restart="restartGame"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue'
import { GameEngine } from '../game/GameEngine'
import type { GameState, Skill } from '../types/game'
import type { PlayerStatsData } from '../game/Player'
import GameHUD from './GameHUD.vue'
import LevelUpModal from './LevelUpModal.vue'
import StartMenu from './StartMenu.vue'
import GameOverModal from './GameOverModal.vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let gameEngine: GameEngine | null = null

const gameState = ref<GameState>('menu')
const playerStats = reactive<PlayerStatsData>({
  health: 100,
  maxHealth: 100,
  experience: 0,
  experienceToLevel: 100,
  level: 1,
  speed: 300,
  damage: 10,
  fireRate: 200,
  bulletSpeed: 500,
  bulletSize: 6,
  bulletCount: 1
})

const levelUpSkills = ref<Skill[]>([])

const startGame = () => {
  if (gameEngine) {
    gameEngine.start()
  }
}

const restartGame = () => {
  if (gameEngine) {
    gameEngine.restart()
  }
}

const selectSkill = (skill: Skill) => {
  if (gameEngine) {
    gameEngine.selectSkill(skill)
  }
}

onMounted(() => {
  if (canvasRef.value) {
    gameEngine = new GameEngine(canvasRef.value, {
      onStateChange: (state: GameState) => {
        gameState.value = state
      },
      onStatsUpdate: (stats: PlayerStatsData) => {
        Object.assign(playerStats, stats)
      },
      onLevelUp: (skills: Skill[]) => {
        levelUpSkills.value = skills
      }
    })
  }
})

onUnmounted(() => {
  if (gameEngine) {
    gameEngine.destroy()
    gameEngine = null
  }
})
</script>

<style scoped>
.game-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #0a0a14;
}

.game-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
}
</style>
