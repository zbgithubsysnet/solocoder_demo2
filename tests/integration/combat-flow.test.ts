import { describe, it, expect, beforeEach } from 'vitest'
import { ExperienceSystem } from '../../src/game/pure/ExperienceSystem'
import { CombatSystem } from '../../src/game/pure/CombatSystem'
import { Collision } from '../../src/game/pure/Collision'
import { DeterministicRandom } from '../../src/game/pure/Random'

describe('集成测试 - 完整战斗流程', () => {
  const config = { baseExpToLevel: 100, expMultiplier: 1.5 }

  describe('Given: 玩家遇到一个史莱姆怪物', () => {
    let rng: DeterministicRandom

    beforeEach(() => {
      rng = new DeterministicRandom(42)
    })

    it('When: 玩家和怪物距离在攻击范围内', () => {
      const player = { position: { x: 100, y: 100 }, radius: 16 }
      const monster = { position: { x: 120, y: 100 }, radius: 16 }

      const inRange = Collision.circleCollision(player, monster)

      expect(inRange).toBe(true)
    })

    it('Then: 玩家可以攻击怪物', () => {
      const monsterStats = { health: 50, maxHealth: 50, damage: 10, radius: 16 }
      const damage = CombatSystem.calculateDamage(20)
      const result = CombatSystem.applyDamage(monsterStats, damage)

      expect(result.health).toBe(30)
    })
  })

  describe('Given: 玩家击杀怪物', () => {
    it('When: 怪物死亡掉落经验', () => {
      let expState = ExperienceSystem.create(config)
      const expValues = [15, 15, 15, 15, 15, 15, 15]

      for (const exp of expValues) {
        const result = ExperienceSystem.addExperience(expState, exp, config)
        expState = result.state
      }

      expect(expState.level).toBe(2)
    })

    it('Then: 玩家升级并弹出技能选择', () => {
      const { state, levelsGained } = ExperienceSystem.addExperience(
        ExperienceSystem.create(config),
        100,
        config
      )

      expect(levelsGained).toBe(1)
      expect(state.level).toBe(2)
    })
  })

  describe('Given: 确定性行为测试', () => {
    it('When: 使用相同种子', () => {
      const rng1 = new DeterministicRandom(12345)
      const rng2 = new DeterministicRandom(12345)

      const seq1 = [rng1.nextInt(0, 9), rng1.nextInt(0, 9), rng1.nextInt(0, 9)]
      const seq2 = [rng2.nextInt(0, 9), rng2.nextInt(0, 9), rng2.nextInt(0, 9)]

      expect(seq1).toEqual(seq2)
    })
  })
})
