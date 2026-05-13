import { describe, it, expect } from 'vitest'
import { ExperienceSystem } from '../../src/game/pure/ExperienceSystem'
import { Collision } from '../../src/game/pure/Collision'
import { CombatSystem } from '../../src/game/pure/CombatSystem'

describe('冒烟测试 - 核心功能验证', () => {
  it('经验系统应该正常升级', () => {
    const config = { baseExpToLevel: 100, expMultiplier: 1.5 }
    const { state } = ExperienceSystem.addExperience(ExperienceSystem.create(config), 100, config)
    expect(state.level).toBe(2)
  })

  it('碰撞检测应该正确工作', () => {
    const a = { position: { x: 0, y: 0 }, radius: 10 }
    const b = { position: { x: 15, y: 0 }, radius: 10 }
    expect(Collision.circleCollision(a, b)).toBe(true)
  })

  it('战斗系统应该正确扣血', () => {
    const stats = { health: 100, maxHealth: 100, damage: 20, radius: 16 }
    const damage = CombatSystem.calculateDamage(20)
    const result = CombatSystem.applyDamage(stats, damage)
    expect(result.health).toBe(80)
  })

  it('死亡判定应该正确', () => {
    const stats = { health: 0, maxHealth: 100, damage: 20, radius: 16 }
    expect(CombatSystem.isDead(stats)).toBe(true)
  })
})
