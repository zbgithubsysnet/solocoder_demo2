import { describe, it, expect } from 'vitest'
import { Physics, type PhysicsState, type PhysicsConfig } from '../../src/game/pure/Physics'

describe('物理系统 - Physics', () => {
  const config: PhysicsConfig = {
    maxSpeed: 300,
    acceleration: 900,
    friction: 10
  }

  const zeroFrictionConfig: PhysicsConfig = {
    maxSpeed: 300,
    acceleration: 900,
    friction: 0
  }

  describe('给定玩家静止在原点', () => {
    let initialState: PhysicsState

    beforeEach(() => {
      initialState = {
        position: { x: 100, y: 100 },
        velocity: { x: 0, y: 0 }
      }
    })

    describe('当玩家向右移动持续 1 秒', () => {
      it('应该增加 X 方向速度但不超过最大速度', () => {
        const result = Physics.updateMovement(
          initialState,
          { x: 1, y: 0 },
          zeroFrictionConfig,
          1
        )

        expect(result.velocity.x).toBe(zeroFrictionConfig.maxSpeed)
        expect(result.velocity.y).toBe(0)
      })

      it('位置应该向右移动', () => {
        const result = Physics.updateMovement(
          initialState,
          { x: 1, y: 0 },
          config,
          0.5
        )

        expect(result.position.x).toBeGreaterThan(100)
      })
    })

    describe('当玩家停止输入', () => {
      it('摩擦力应该使速度逐渐衰减', () => {
        const movingState: PhysicsState = {
          position: { x: 100, y: 100 },
          velocity: { x: 300, y: 0 }
        }

        const result = Physics.updateMovement(
          movingState,
          { x: 0, y: 0 },
          config,
          0.5
        )

        expect(result.velocity.x).toBeLessThan(300)
        expect(result.velocity.x).toBeGreaterThan(0)
      })
    })

    describe('当玩家斜向移动', () => {
      it('速度应该归一化', () => {
        const result = Physics.updateMovement(
          initialState,
          { x: 1, y: 1 },
          zeroFrictionConfig,
          1
        )

        const speed = Math.sqrt(result.velocity.x ** 2 + result.velocity.y ** 2)
        expect(speed).toBeCloseTo(zeroFrictionConfig.maxSpeed, 0.1)
      })
    })
  })

  describe('边界限制测试', () => {
    it('当玩家超出左边界时应该被限制', () => {
      const result = Physics.clampPosition(
        { x: -10, y: 50 },
        { x: 0, y: 0, width: 1280, height: 720 },
        20
      )

      expect(result.x).toBe(20)
    })

    it('当玩家超出右边界时应该被限制', () => {
      const result = Physics.clampPosition(
        { x: 1300, y: 50 },
        { x: 0, y: 0, width: 1280, height: 720 },
        20
      )

      expect(result.x).toBe(1260)
    })

    it('当玩家超出下边界时应该被限制', () => {
      const result = Physics.clampPosition(
        { x: 50, y: 800 },
        { x: 0, y: 0, width: 1280, height: 720 },
        20
      )

      expect(result.y).toBe(700)
    })
  })

  describe('角度计算', () => {
    it('从原点指向右应该返回 0 弧度', () => {
      const angle = Physics.calculateAngle({ x: 0, y: 0 }, { x: 1, y: 0 })
      expect(angle).toBeCloseTo(0, 0.001)
    })

    it('从原点指向下应该返回 PI/2 弧度', () => {
      const angle = Physics.calculateAngle({ x: 0, y: 0 }, { x: 0, y: 1 })
      expect(angle).toBeCloseTo(Math.PI / 2, 0.001)
    })
  })

  describe('验收用例：玩家移动物理', () => {
    it('Given: 玩家静止在屏幕中央', () => {
      const state = {
        position: { x: 640, y: 360 },
        velocity: { x: 0, y: 0 }
      }

      expect(state.velocity.x).toBe(0)
      expect(state.velocity.y).toBe(0)
    })

    it('When: 玩家按住 W 键持续向上移动', () => {
      const state: PhysicsState = {
        position: { x: 640, y: 360 },
        velocity: { x: 0, y: 0 }
      }

      const result = Physics.updateMovement(
        state,
        { x: 0, y: -1 },
        config,
        0.1
      )

      expect(result.velocity.y).toBeLessThan(0)
      expect(result.position.y).toBeLessThan(360)
    })

    it('Then: 玩家应该向上加速并保持在屏幕内', () => {
      const state: PhysicsState = {
        position: { x: 640, y: 20 },
        velocity: { x: 0, y: -500 }
      }

      const moved = Physics.updateMovement(
        state,
        { x: 0, y: -1 },
        config,
        0.1
      )

      const clamped = Physics.clampPosition(
        moved.position,
        { x: 0, y: 0, width: 1280, height: 720 },
        16
      )

      expect(clamped.y).toBe(16)
    })
  })
})
