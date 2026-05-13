import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameHUD from '../../../src/components/GameHUD.vue'

describe('GameHUD 组件', () => {
  const baseStats = {
    health: 80,
    maxHealth: 100,
    experience: 50,
    experienceToLevel: 100,
    level: 3,
    speed: 300,
    damage: 15,
    fireRate: 200,
    bulletSpeed: 500,
    bulletSize: 6,
    bulletCount: 1
  }

  it('应该正确渲染玩家等级', () => {
    const wrapper = mount(GameHUD, {
      props: { stats: baseStats }
    })
    expect(wrapper.text()).toContain('3')
    expect(wrapper.text()).toContain('等级')
  })

  it('应该正确渲染生命值', () => {
    const wrapper = mount(GameHUD, {
      props: { stats: baseStats }
    })
    expect(wrapper.text()).toContain('80 / 100')
  })

  it('应该正确渲染经验值', () => {
    const wrapper = mount(GameHUD, {
      props: { stats: baseStats }
    })
    expect(wrapper.text()).toContain('50 / 100')
  })

  it('应该正确渲染角色属性', () => {
    const wrapper = mount(GameHUD, {
      props: { stats: baseStats }
    })
    expect(wrapper.text()).toContain('15')
    expect(wrapper.text()).toContain('300')
  })

  it('当生命值满时不显示溢出', () => {
    const fullHealthStats = { ...baseStats, health: 100, maxHealth: 100 }
    const wrapper = mount(GameHUD, {
      props: { stats: fullHealthStats }
    })
    expect(wrapper.text()).toContain('100 / 100')
  })
})
