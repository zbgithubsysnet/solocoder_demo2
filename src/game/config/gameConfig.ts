export const WORLD_CONFIG = {
  width: 1280,
  height: 720,
  gridSize: 40
} as const

export const SPAWN_CONFIG = {
  margin: 50,
  baseInterval: 1.5,
  difficultyIntervalStep: 0.1,
  minInterval: 0.3,
  difficultyTimeStep: 30,
  maxMonstersPerSpawn: 3,
  baseMonstersPerSpawn: 1
} as const

export const DIFFICULTY_CONFIG = {
  batUnlockLevel: 2,
  skeletonUnlockLevel: 3
} as const

export const PLAYER_CONFIG = {
  radius: 16,
  invincibleFlashInterval: 100,
  invincibleDuration: 500,
  minVelocityThreshold: 1,
  friction: 10,
  pixelSize: 2
} as const

export const EXPERIENCE_ORB_CONFIG = {
  radius: 8,
  baseSpeed: 100,
  speedVariation: 100,
  attractRadius: 150,
  attractForce: 500,
  maxSpeed: 400,
  pulseFrequency: 5,
  pixelSize: 2
} as const

export const BULLET_CONFIG = {
  lifeTime: 2
} as const

export const MONSTER_CONFIG = {
  defaultType: 'slime' as const,
  animationInterval: 0.15,
  healthBarWidth: 30,
  healthBarHeight: 4,
  pixelSize: 2
} as const
