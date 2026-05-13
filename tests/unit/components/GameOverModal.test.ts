import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameOverModal from '../../../src/components/GameOverModal.vue'

describe('GameOverModal 组件', () => {
  it('当 visible 为 true 时应该显示游戏结束面板', () => {
    const wrapper = mount(GameOverModal, {
      props: { visible: true, level: 5 }
    })
    expect(wrapper.text()).toContain('游戏结束')
  })

  it('应该显示最终等级', () => {
    const wrapper = mount(GameOverModal, {
      props: { visible: true, level: 10 }
    })
    expect(wrapper.text()).toContain('10')
    expect(wrapper.text()).toContain('最终等级')
  })

  it('应该显示再来一局按钮', () => {
    const wrapper = mount(GameOverModal, {
      props: { visible: true, level: 5 }
    })
    expect(wrapper.find('button').text()).toContain('再来一局')
  })

  it('点击按钮应该触发 restart 事件', async () => {
    const wrapper = mount(GameOverModal, {
      props: { visible: true, level: 5 }
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('restart')).toBeTruthy()
  })

  it('当 visible 为 false 时不显示', () => {
    const wrapper = mount(GameOverModal, {
      props: { visible: false, level: 5 }
    })
    expect(wrapper.text()).not.toContain('游戏结束')
  })
})
