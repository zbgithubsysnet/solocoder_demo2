import { Skill, PlayerStats } from '../types/game'

export const skillPool: Skill[] = [
  {
    id: 'health_boost',
    name: '生命强化',
    description: '最大生命值 +20，恢复全部生命',
    apply: (stats: PlayerStats) => ({
      ...stats,
      maxHealth: stats.maxHealth + 20,
      health: stats.maxHealth + 20
    })
  },
  {
    id: 'damage_boost',
    name: '伤害强化',
    description: '子弹伤害 +5',
    apply: (stats: PlayerStats) => ({
      ...stats,
      damage: stats.damage + 5
    })
  },
  {
    id: 'speed_boost',
    name: '速度提升',
    description: '移动速度 +50',
    apply: (stats: PlayerStats) => ({
      ...stats,
      speed: stats.speed + 50
    })
  },
  {
    id: 'fire_rate',
    name: '射速提升',
    description: '射击间隔 -30ms',
    apply: (stats: PlayerStats) => ({
      ...stats,
      fireRate: Math.max(50, stats.fireRate - 30)
    })
  },
  {
    id: 'bullet_speed',
    name: '弹速提升',
    description: '子弹速度 +100',
    apply: (stats: PlayerStats) => ({
      ...stats,
      bulletSpeed: stats.bulletSpeed + 100
    })
  },
  {
    id: 'bullet_size',
    name: '巨型子弹',
    description: '子弹大小 +3',
    apply: (stats: PlayerStats) => ({
      ...stats,
      bulletSize: stats.bulletSize + 3
    })
  },
  {
    id: 'multi_shot',
    name: '多重射击',
    description: '每次射击多发射一颗子弹',
    apply: (stats: PlayerStats) => ({
      ...stats,
      bulletCount: stats.bulletCount + 1
    })
  },
  {
    id: 'health_regen',
    name: '生命恢复',
    description: '恢复 30 点生命值',
    apply: (stats: PlayerStats) => ({
      ...stats,
      health: Math.min(stats.maxHealth, stats.health + 30)
    })
  }
]

export function getRandomSkills(count: number = 3): Skill[] {
  const shuffled = [...skillPool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
