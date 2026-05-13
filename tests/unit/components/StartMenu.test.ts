import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StartMenu from '../../../src/components/StartMenu.vue'

describe('StartMenu 组件', () => {
  it('应该显示游戏标题', () => {
    const wrapper = mount(StartMenu)
    expect(wrapper.text()).toContain('Pixel Survivor')
  })

  it('应该显示操作说明', () => {
    const wrapper = mount(StartMenu)
    expect(wrapper.text()).toContain('W A S D')
    expect(wrapper.text()).toContain('移动')
    expect(wrapper.text()).toContain('射击')
  })

  it('应该显示开始游戏按钮', () => {
    const wrapper = mount(StartMenu)
    expect(wrapper.find('button').text()).toContain('开始游戏')
  })

  it('点击按钮应该触发 start 事件', async () => {
    const wrapper = mount(StartMenu)
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('start')).toBeTruthy()
  })
})
