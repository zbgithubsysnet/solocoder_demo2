import { describe, it, expect } from 'vitest'
import { ExperienceSystem, type ExperienceSystemState } from '../../src/game/pure/ExperienceSystem'

describe('经验升级系统 - ExperienceSystem', () => {
  const config = { baseExpToLevel: 100, expMultiplier: 1.5 }

  describe('给定玩家从 1 级开始', () => {
    let initialState: ExperienceSystemState

    beforeEach(() => {
      initialState = ExperienceSystem.create(config)
    })

    describe('当玩家获得 50 经验', () => {
      it('经验值增加但不升级', () => {
        const { state, levelsGained } = ExperienceSystem.addExperience(initialState, 50, config)

        expect(state.level).toBe(1)
        expect(state.experience).toBe(50)
        expect(state.experienceToLevel).toBe(100)
        expect(levelsGained).toBe(0)
      })
    })

    describe('当玩家获得 100 经验', () => {
      it('应该升级到 2 级，经验值清零，升级所需经验增加', () => {
        const { state, levelsGained } = ExperienceSystem.addExperience(initialState, 100, config)

        expect(state.level).toBe(2)
        expect(state.experience).toBe(0)
        expect(state.experienceToLevel).toBe(150)
        expect(levelsGained).toBe(1)
      })
    })

    describe('当玩家获得 300 经验', () => {
      it('应该连续升级到 3 级，剩余经验计算正确', () => {
        const { state, levelsGained } = ExperienceSystem.addExperience(initialState, 300, config)

        expect(state.level).toBe(3)
        expect(state.experience).toBe(50)
        expect(state.experienceToLevel).toBe(225)
        expect(levelsGained).toBe(2)
      })
    })

    describe('给定玩家经验值为 75', () => {
      it('应该返回正确的进度百分比', () => {
        const state: ExperienceSystemState = {
          level: 1,
          experience: 75,
          experienceToLevel: 100
        }

        expect(ExperienceSystem.getProgress(state)).toBe(0.75)
      })
    })
  })

  describe('验收用例：玩家击杀怪物获得经验并升级', () => {
    it('Given: 玩家处于 1 级，经验值 0，需要 100 经验升级', () => {
      const state = ExperienceSystem.create(config)
      expect(state.level).toBe(1)
      expect(state.experience).toBe(0)
      expect(state.experienceToLevel).toBe(100)
    })

    it('When: 玩家击杀一个史莱姆获得 15 经验', () => {
      const initialState = ExperienceSystem.create(config)
      const { state, levelsGained } = ExperienceSystem.addExperience(initialState, 15, config)

      expect(state.experience).toBe(15)
      expect(levelsGained).toBe(0)
    })

    it('Then: 玩家经验增加但等级不变', () => {
      const initialState = ExperienceSystem.create(config)
      const { state } = ExperienceSystem.addExperience(initialState, 15, config)

      expect(state.level).toBe(1)
      expect(ExperienceSystem.getProgress(state)).toBe(0.15)
    })

    it('Given: 玩家连续击杀多个怪物累计获得 120 经验', () => {
      let state = ExperienceSystem.create(config)
      state = ExperienceSystem.addExperience(state, 50, config).state
      state = ExperienceSystem.addExperience(state, 50, config).state
      const result = ExperienceSystem.addExperience(state, 20, config)

      expect(result.state.level).toBe(2)
      expect(result.state.experience).toBe(20)
      expect(result.state.experienceToLevel).toBe(150)
    })
  })
})
