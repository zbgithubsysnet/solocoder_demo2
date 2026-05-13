import type { Vector2 } from '../../types/game'

export interface CircleCollider {
  position: Vector2
  radius: number
}

export const Collision = {
  circleCollision(a: CircleCollider, b: CircleCollider): boolean {
    const dx = a.position.x - b.position.x
    const dy = a.position.y - b.position.y
    const distanceSq = dx * dx + dy * dy
    const radiusSum = a.radius + b.radius
    return distanceSq < radiusSum * radiusSum
  },

  pointInCircle(point: Vector2, circle: CircleCollider): boolean {
    const dx = point.x - circle.position.x
    const dy = point.y - circle.position.y
    const distanceSq = dx * dx + dy * dy
    return distanceSq < circle.radius * circle.radius
  },

  circleRectCollision(circle: CircleCollider, rect: { x: number; y: number; width: number; height: number }): boolean {
    const closestX = Math.max(rect.x, Math.min(circle.position.x, rect.x + rect.width))
    const closestY = Math.max(rect.y, Math.min(circle.position.y, rect.y + rect.height))
    const dx = circle.position.x - closestX
    const dy = circle.position.y - closestY
    const distanceSq = dx * dx + dy * dy
    return distanceSq < circle.radius * circle.radius
  },

  calculateOverlap(a: CircleCollider, b: CircleCollider): { overlap: number; normal: Vector2 } | null {
    const dx = a.position.x - b.position.x
    const dy = a.position.y - b.position.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    const radiusSum = a.radius + b.radius

    if (distance >= radiusSum) return null

    const overlap = radiusSum - distance
    const normal = distance > 0
      ? { x: dx / distance, y: dy / distance }
      : { x: 0, y: -1 }

    return { overlap, normal }
  }
} as const
