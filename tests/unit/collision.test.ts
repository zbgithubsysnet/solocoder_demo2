import { describe, it, expect } from 'vitest'
import { Collision, type CircleCollider } from '../../src/game/pure/Collision'

describe('碰撞检测系统 - Collision', () => {
  describe('圆形碰撞检测', () => {
    it('当两个圆形重叠时应该返回 true', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }
      const b: CircleCollider = {
        position: { x: 15, y: 0 },
        radius: 10
      }

      expect(Collision.circleCollision(a, b)).toBe(true)
    })

    it('当两个圆形刚好接触时应该返回 false', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }
      const b: CircleCollider = {
        position: { x: 20, y: 0 },
        radius: 10
      }

      expect(Collision.circleCollision(a, b)).toBe(false)
    })

    it('当两个圆形分开时应该返回 false', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }
      const b: CircleCollider = {
        position: { x: 50, y: 0 },
        radius: 10
      }

      expect(Collision.circleCollision(a, b)).toBe(false)
    })

    it('完全重叠时应该返回 true', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 20
      }
      const b: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }

      expect(Collision.circleCollision(a, b)).toBe(true)
    })
  })

  describe('点在圆内检测', () => {
    it('点在圆内时应该返回 true', () => {
      const circle: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }

      expect(Collision.pointInCircle({ x: 5, y: 5 }, circle)).toBe(true)
    })

    it('点在圆上时应该返回 false', () => {
      const circle: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }

      expect(Collision.pointInCircle({ x: 10, y: 0 }, circle)).toBe(false)
    })
  })

  describe('碰撞重叠计算', () => {
    it('应该计算正确的重叠量和法线方向', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }
      const b: CircleCollider = {
        position: { x: 15, y: 0 },
        radius: 10
      }

      const result = Collision.calculateOverlap(a, b)

      expect(result).not.toBeNull()
      expect(result?.overlap).toBe(5)
      expect(result?.normal.x).toBe(-1)
      expect(result?.normal.y).toBe(0)
    })

    it('没有碰撞时应该返回 null', () => {
      const a: CircleCollider = {
        position: { x: 0, y: 0 },
        radius: 10
      }
      const b: CircleCollider = {
        position: { x: 30, y: 0 },
        radius: 10
      }

      expect(Collision.calculateOverlap(a, b)).toBeNull()
    })
  })

  describe('验收用例：子弹与怪物碰撞', () => {
    it('Given: 子弹半径 6，怪物半径 16', () => {
      const bullet: CircleCollider = {
        position: { x: 100, y: 100 },
        radius: 6
      }
      const monster: CircleCollider = {
        position: { x: 120, y: 100 },
        radius: 16
      }

      expect(bullet.radius).toBe(6)
      expect(monster.radius).toBe(16)
    })

    it('When: 子弹距离怪物 20 单位（碰撞半径之和 22）', () => {
      const bullet: CircleCollider = {
        position: { x: 100, y: 100 },
        radius: 6
      }
      const monster: CircleCollider = {
        position: { x: 120, y: 100 },
        radius: 16
      }

      const collided = Collision.circleCollision(bullet, monster)

      expect(collided).toBe(true)
    })

    it('Then: 应该判定命中', () => {
      const bullet: CircleCollider = {
        position: { x: 100, y: 100 },
        radius: 6
      }
      const monster: CircleCollider = {
        position: { x: 120, y: 100 },
        radius: 16
      }

      const overlap = Collision.calculateOverlap(bullet, monster)

      expect(overlap).not.toBeNull()
      expect(overlap?.overlap).toBe(2)
    })

    it('When: 子弹距离怪物 25 单位（超出碰撞范围）', () => {
      const bullet: CircleCollider = {
        position: { x: 100, y: 100 },
        radius: 6
      }
      const monster: CircleCollider = {
        position: { x: 125, y: 100 },
        radius: 16
      }

      const collided = Collision.circleCollision(bullet, monster)

      expect(collided).toBe(false)
    })

    it('Then: 应该判定未命中', () => {
      const bullet: CircleCollider = {
        position: { x: 100, y: 100 },
        radius: 6
      }
      const monster: CircleCollider = {
        position: { x: 125, y: 100 },
        radius: 16
      }

      const overlap = Collision.calculateOverlap(bullet, monster)

      expect(overlap).toBeNull()
    })
  })
})
