export interface Vector2 {
  x: number
  y: number
}

export interface Entity {
  id: number
  position: Vector2
  velocity: Vector2
  radius: number
  active: boolean
  update(dt: number): void
  render(ctx: CanvasRenderingContext2D): void
}

export interface PlayerStats {
  health: number
  maxHealth: number
  experience: number
  experienceToLevel: number
  level: number
  speed: number
  damage: number
  fireRate: number
  bulletSpeed: number
  bulletSize: number
  bulletCount: number
}

export interface MonsterStats {
  health: number
  maxHealth: number
  speed: number
  damage: number
  radius: number
  experienceReward: number
}

export interface Skill {
  id: string
  name: string
  description: string
  apply: (stats: PlayerStats) => PlayerStats
}

export interface Particle {
  position: Vector2
  velocity: Vector2
  color: string
  size: number
  life: number
  maxLife: number
  decay: number
}

export type GameState = 'menu' | 'playing' | 'paused' | 'levelUp' | 'gameOver'
