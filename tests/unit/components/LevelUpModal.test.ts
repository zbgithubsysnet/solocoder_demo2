import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LevelUpModal from '../../../src/components/LevelUpModal.vue'

describe('LevelUpModal 组件', () => {
  const mockSkills = [
    { id: 'damage', name: '伤害强化', description: '伤害 +5', apply: (s: any) => s },
    { id: 'health', name: '生命强化', description: '生命 +20', apply: (s: any) => s },
    { id: 'speed', name: '速度提升', description: '速度 +50', apply: (s: any) => s }
  ]

  it('当 visible 为 true 时应该显示升级面板', () => {
    const wrapper = mount(LevelUpModal, {
      props: { visible: true, skills: mockSkills }
    })
    expect(wrapper.text()).toContain('升级')
  })

  it('应该显示所有三个技能选项', () => {
    const wrapper = mount(LevelUpModal, {
      props: { visible: true, skills: mockSkills }
    })
    expect(wrapper.text()).toContain('伤害强化')
    expect(wrapper.text()).toContain('生命强化')
    expect(wrapper.text()).toContain('速度提升')
  })

  it('应该显示技能描述', () => {
    const wrapper = mount(LevelUpModal, {
      props: { visible: true, skills: mockSkills }
    })
    expect(wrapper.text()).toContain('伤害 +5')
    expect(wrapper.text()).toContain('生命 +20')
    expect(wrapper.text()).toContain('速度 +50')
  })

  it('点击技能卡片应该触发 select 事件', async () => {
    const wrapper = mount(LevelUpModal, {
      props: { visible: true, skills: mockSkills }
    })
    const skillCards = wrapper.findAll('.skill-card')
    await skillCards[0].trigger('click')
    expect(wrapper.emitted('select')).toBeTruthy()
  })

  it('当 visible 为 false 时不显示', () => {
    const wrapper = mount(LevelUpModal, {
      props: { visible: false, skills: mockSkills }
    })
    expect(wrapper.text()).not.toContain('升级')
  })
})
