import type { Vector2 } from '../../types/game'

export const Vector = {
  add(a: Vector2, b: Vector2): Vector2 {
    return { x: a.x + b.x, y: a.y + b.y }
  },

  sub(a: Vector2, b: Vector2): Vector2 {
    return { x: a.x - b.x, y: a.y - b.y }
  },

  scale(v: Vector2, s: number): Vector2 {
    return { x: v.x * s, y: v.y * s }
  },

  length(v: Vector2): number {
    return Math.sqrt(v.x * v.x + v.y * v.y)
  },

  normalize(v: Vector2): Vector2 {
    const len = Vector.length(v)
    if (len === 0) return { x: 0, y: 0 }
    return { x: v.x / len, y: v.y / len }
  },

  distance(a: Vector2, b: Vector2): number {
    const dx = a.x - b.x
    const dy = a.y - b.y
    return Math.sqrt(dx * dx + dy * dy)
  },

  dot(a: Vector2, b: Vector2): number {
    return a.x * b.x + a.y * b.y
  }
} as const
