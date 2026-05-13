import { describe, it, expect } from 'vitest'
import { CombatSystem, type CombatStats } from '../../src/game/pure/CombatSystem'

describe('战斗系统 - CombatSystem', () => {
  describe('给定玩家和怪物处于战斗状态', () => {
    const player: CombatStats = {
      health: 100,
      maxHealth: 100,
      damage: 20,
      radius: 16
    }

    const monster: CombatStats = {
      health: 50,
      maxHealth: 50,
      damage: 15,
      radius: 16
    }

    describe('当玩家攻击怪物时', () => {
      it('应该正确计算并扣除怪物生命值', () => {
        const damage = CombatSystem.calculateDamage(player.damage)
        const result = CombatSystem.applyDamage(monster, damage)

        expect(result.health).toBe(30)
        expect(result.maxHealth).toBe(50)
      })

      it('应该判定怪物在攻击范围内', () => {
        const canAttack = CombatSystem.canAttack({
          attacker: player,
          defender: monster,
          distance: 20
        })

        expect(canAttack).toBe(true)
      })

      it('应该判定怪物不在攻击范围内', () => {
        const canAttack = CombatSystem.canAttack({
          attacker: player,
          defender: monster,
          distance: 100
        })

        expect(canAttack).toBe(false)
      })
    })

    describe('当怪物攻击玩家时', () => {
      it('应该正确计算并扣除玩家生命值', () => {
        const damage = CombatSystem.calculateDamage(monster.damage)
        const result = CombatSystem.applyDamage(player, damage)

        expect(result.health).toBe(85)
      })
    })
  })

  describe('给定怪物生命值为 0', () => {
    const deadMonster: CombatStats = {
      health: 0,
      maxHealth: 50,
      damage: 15,
      radius: 16
    }

    it('应该判定怪物已死亡', () => {
      expect(CombatSystem.isDead(deadMonster)).toBe(true)
    })
  })

  describe('给定玩家需要恢复生命值', () => {
    const injuredPlayer: CombatStats = {
      health: 50,
      maxHealth: 100,
      damage: 20,
      radius: 16
    }

    it('应该恢复生命值但不超过最大生命值', () => {
      const result = CombatSystem.heal(injuredPlayer, 30)
      expect(result.health).toBe(80)
    })

    it('应该恢复生命值到最大值', () => {
      const result = CombatSystem.heal(injuredPlayer, 100)
      expect(result.health).toBe(100)
    })
  })

  describe('给定防御值减伤', () => {
    it('应该应用防御减伤', () => {
      const damage = CombatSystem.calculateDamage(20, 5)
      expect(damage).toBe(15)
    })

    it('防御值大于伤害时返回 0', () => {
      const damage = CombatSystem.calculateDamage(10, 20)
      expect(damage).toBe(0)
    })
  })
})
