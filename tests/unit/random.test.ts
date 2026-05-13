import { describe, it, expect, beforeEach } from 'vitest'
import { DeterministicRandom } from '../../src/game/pure/Random'

describe('确定性随机数生成器 - DeterministicRandom', () => {
  describe('给定相同的随机种子', () => {
    let rng: DeterministicRandom

    beforeEach(() => {
      rng = new DeterministicRandom(12345)
    })

    it('应该生成相同的随机数序列', () => {
      const rng1 = new DeterministicRandom(12345)
      const rng2 = new DeterministicRandom(12345)

      const seq1 = [rng1.next(), rng1.next(), rng1.next()]
      const seq2 = [rng2.next(), rng2.next(), rng2.next()]

      expect(seq1).toEqual(seq2)
    })

    it('生成的随机数应该在 [0, 1) 范围内', () => {
      for (let i = 0; i < 100; i++) {
        const value = rng.next()
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThan(1)
      }
    })

    it('nextRange 应该在指定范围内', () => {
      for (let i = 0; i < 100; i++) {
        const value = rng.nextRange(-10, 10)
        expect(value).toBeGreaterThanOrEqual(-10)
        expect(value).toBeLessThan(10)
      }
    })

    it('nextInt 应该生成整数', () => {
      for (let i = 0; i < 100; i++) {
        const value = rng.nextInt(0, 10)
        expect(Number.isInteger(value)).toBe(true)
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(10)
      }
    })

    it('nextFromArray 应该从数组中取值', () => {
      const arr = ['a', 'b', 'c']
      for (let i = 0; i < 100; i++) {
        const value = rng.nextFromArray(arr)
        expect(arr).toContain(value)
      }
    })
  })

  describe('给定不同的随机种子', () => {
    it('应该生成不同的随机数序列', () => {
      const rng1 = new DeterministicRandom(12345)
      const rng2 = new DeterministicRandom(99999)

      const seq1 = [rng1.next(), rng1.next(), rng1.next()]
      const seq2 = [rng2.next(), rng2.next(), rng2.next()]

      expect(seq1).not.toEqual(seq2)
    })
  })

  describe('给定重置后的随机数生成器', () => {
    it('应该重新开始相同的序列', () => {
      const rng = new DeterministicRandom(12345)
      const first = rng.next()

      rng.reset()
      const second = rng.next()

      expect(first).toBe(second)
    })
  })

  describe('验收用例：确定性怪物生成', () => {
    it('Given: 使用固定种子初始化随机数生成器', () => {
      const rng = new DeterministicRandom(42)
      expect(rng).toBeDefined()
    })

    it('When: 连续生成 3 个怪物类型', () => {
      const rng = new DeterministicRandom(42)
      const types = ['slime', 'bat', 'skeleton']

      const results = [
        rng.nextFromArray(types),
        rng.nextFromArray(types),
        rng.nextFromArray(types)
      ]

      expect(results).toHaveLength(3)
    })

    it('Then: 相同种子每次生成结果一致', () => {
      const rng1 = new DeterministicRandom(42)
      const rng2 = new DeterministicRandom(42)
      const types = ['slime', 'bat', 'skeleton']

      const results1 = [
        rng1.nextFromArray(types),
        rng1.nextFromArray(types),
        rng1.nextFromArray(types)
      ]

      const results2 = [
        rng2.nextFromArray(types),
        rng2.nextFromArray(types),
        rng2.nextFromArray(types)
      ]

      expect(results1).toEqual(results2)
    })
  })
})
