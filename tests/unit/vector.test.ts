import { describe, it, expect } from 'vitest'
import { Vector } from '../../src/game/pure/Vector2'

describe('向量计算 - Vector2', () => {
  describe('向量加法', () => {
    it('应该正确计算两个向量的和', () => {
      const a = { x: 1, y: 2 }
      const b = { x: 3, y: 4 }
      const result = Vector.add(a, b)

      expect(result.x).toBe(4)
      expect(result.y).toBe(6)
    })
  })

  describe('向量减法', () => {
    it('应该正确计算两个向量的差', () => {
      const a = { x: 5, y: 7 }
      const b = { x: 2, y: 3 }
      const result = Vector.sub(a, b)

      expect(result.x).toBe(3)
      expect(result.y).toBe(4)
    })
  })

  describe('向量缩放', () => {
    it('应该正确缩放向量', () => {
      const v = { x: 2, y: 3 }
      const result = Vector.scale(v, 2)

      expect(result.x).toBe(4)
      expect(result.y).toBe(6)
    })
  })

  describe('向量长度', () => {
    it('应该正确计算向量长度', () => {
      const v = { x: 3, y: 4 }
      const result = Vector.length(v)

      expect(result).toBe(5)
    })

    it('零向量长度为 0', () => {
      const v = { x: 0, y: 0 }
      const result = Vector.length(v)

      expect(result).toBe(0)
    })
  })

  describe('向量归一化', () => {
    it('应该将向量归一化为单位向量', () => {
      const v = { x: 3, y: 4 }
      const result = Vector.normalize(v)

      expect(result.x).toBeCloseTo(0.6, 0.001)
      expect(result.y).toBeCloseTo(0.8, 0.001)
    })

    it('零向量归一化后仍为零向量', () => {
      const v = { x: 0, y: 0 }
      const result = Vector.normalize(v)

      expect(result.x).toBe(0)
      expect(result.y).toBe(0)
    })
  })

  describe('点积', () => {
    it('应该正确计算点积', () => {
      const a = { x: 2, y: 3 }
      const b = { x: 4, y: 5 }
      const result = Vector.dot(a, b)

      expect(result).toBe(23)
    })

    it('垂直向量点积为 0', () => {
      const a = { x: 1, y: 0 }
      const b = { x: 0, y: 1 }
      const result = Vector.dot(a, b)

      expect(result).toBe(0)
    })
  })

  describe('距离', () => {
    it('应该正确计算两点之间的距离', () => {
      const a = { x: 0, y: 0 }
      const b = { x: 3, y: 4 }
      const result = Vector.distance(a, b)

      expect(result).toBe(5)
    })
  })
})
