import { describe, it, expect } from 'vitest'
import { skillPool, getRandomSkills } from '../../src/game/Skills'
import type { PlayerStats } from '../../src/types/game'

describe('技能系统 - Skills', () => {
  const baseStats: PlayerStats = {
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
  }

  describe('技能池', () => {
    it('应该包含正确数量的技能', () => {
      expect(skillPool.length).toBe(8)
    })

    it('每个技能应该有唯一的 ID', () => {
      const ids = skillPool.map(s => s.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(skillPool.length)
    })

    it('每个技能应该有名称、描述和应用函数', () => {
      for (const skill of skillPool) {
        expect(skill.id).toBeDefined()
        expect(skill.name).toBeDefined()
        expect(skill.description).toBeDefined()
        expect(typeof skill.apply).toBe('function')
      }
    })
  })

  describe('生命强化技能', () => {
    it('应该增加最大生命值并恢复', () => {
      const healthSkill = skillPool.find(s => s.id === 'health_boost')
      expect(healthSkill).toBeDefined()

      const result = healthSkill!.apply(baseStats)

      expect(result.maxHealth).toBe(120)
      expect(result.health).toBe(120)
    })
  })

  describe('伤害强化技能', () => {
    it('应该增加伤害值', () => {
      const damageSkill = skillPool.find(s => s.id === 'damage_boost')
      expect(damageSkill).toBeDefined()

      const result = damageSkill!.apply(baseStats)

      expect(result.damage).toBe(15)
    })
  })

  describe('速度提升技能', () => {
    it('应该增加移动速度', () => {
      const speedSkill = skillPool.find(s => s.id === 'speed_boost')
      expect(speedSkill).toBeDefined()

      const result = speedSkill!.apply(baseStats)

      expect(result.speed).toBe(350)
    })
  })

  describe('射速提升技能', () => {
    it('应该减少射击间隔', () => {
      const fireRateSkill = skillPool.find(s => s.id === 'fire_rate')
      expect(fireRateSkill).toBeDefined()

      const result = fireRateSkill!.apply(baseStats)

      expect(result.fireRate).toBe(170)
    })

    it('不应该低于最小射速', () => {
      const fireRateSkill = skillPool.find(s => s.id === 'fire_rate')
      const lowStats = { ...baseStats, fireRate: 60 }

      const result = fireRateSkill!.apply(lowStats)

      expect(result.fireRate).toBe(50)
    })
  })

  describe('多重射击技能', () => {
    it('应该增加子弹数量', () => {
      const multiShotSkill = skillPool.find(s => s.id === 'multi_shot')
      expect(multiShotSkill).toBeDefined()

      const result = multiShotSkill!.apply(baseStats)

      expect(result.bulletCount).toBe(2)
    })
  })

  describe('生命恢复技能', () => {
    it('应该恢复生命值但不超过最大值', () => {
      const healSkill = skillPool.find(s => s.id === 'health_regen')
      expect(healSkill).toBeDefined()

      const injuredStats = { ...baseStats, health: 50 }
      const result = healSkill!.apply(injuredStats)

      expect(result.health).toBe(80)
      expect(result.maxHealth).toBe(100)
    })

    it('不应该超过最大生命值', () => {
      const healSkill = skillPool.find(s => s.id === 'health_regen')
      expect(healSkill).toBeDefined()

      const result = healSkill!.apply(baseStats)

      expect(result.health).toBe(100)
    })
  })

  describe('getRandomSkills', () => {
    it('应该返回指定数量的随机技能', () => {
      const skills = getRandomSkills(3)
      expect(skills.length).toBe(3)
    })

    it('返回的技能应该不重复', () => {
      const skills = getRandomSkills(3)
      const ids = skills.map(s => s.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(3)
    })
  })

  describe('验收用例：玩家升级选择技能', () => {
    it('Given: 玩家基础属性伤害 10', () => {
      expect(baseStats.damage).toBe(10)
    })

    it('When: 玩家选择「伤害强化」技能', () => {
      const damageSkill = skillPool.find(s => s.id === 'damage_boost')
      const result = damageSkill!.apply(baseStats)

      expect(result.damage).toBeGreaterThan(baseStats.damage)
    })

    it('Then: 玩家伤害应该提升 5 点', () => {
      const damageSkill = skillPool.find(s => s.id === 'damage_boost')
      const result = damageSkill!.apply(baseStats)

      expect(result.damage).toBe(15)
    })

    it('Given: 玩家选择「多重射击」连续 3 次', () => {
      const multiShotSkill = skillPool.find(s => s.id === 'multi_shot')

      let stats = { ...baseStats }
      stats = multiShotSkill!.apply(stats)
      stats = multiShotSkill!.apply(stats)
      stats = multiShotSkill!.apply(stats)

      expect(stats.bulletCount).toBe(4)
    })
  })
})
