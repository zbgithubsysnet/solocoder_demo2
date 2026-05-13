export interface PhysicsState {
  position: { x: number; y: number }
  velocity: { x: number; y: number }
}

export interface PhysicsConfig {
  maxSpeed: number
  acceleration: number
  friction: number
}

export const Physics = {
  updateMovement(
    state: PhysicsState,
    input: { x: number; y: number },
    config: PhysicsConfig,
    dt: number
  ): PhysicsState {
    const newVelocity = { ...state.velocity }

    newVelocity.x += input.x * config.acceleration * dt
    newVelocity.y += input.y * config.acceleration * dt

    const currentSpeed = Math.sqrt(newVelocity.x ** 2 + newVelocity.y ** 2)
    if (currentSpeed > config.maxSpeed) {
      const scale = config.maxSpeed / currentSpeed
      newVelocity.x *= scale
      newVelocity.y *= scale
    }

    const frictionFactor = Math.pow(0.9, config.friction * dt)
    newVelocity.x *= frictionFactor
    newVelocity.y *= frictionFactor

    if (Math.abs(newVelocity.x) < 0.001) newVelocity.x = 0
    if (Math.abs(newVelocity.y) < 0.001) newVelocity.y = 0

    const newPosition = {
      x: state.position.x + newVelocity.x * dt,
      y: state.position.y + newVelocity.y * dt
    }

    return { position: newPosition, velocity: newVelocity }
  },

  clampPosition(
    position: { x: number; y: number },
    bounds: { x: number; y: number; width: number; height: number },
    radius: number
  ): { x: number; y: number } {
    return {
      x: Math.max(bounds.x + radius, Math.min(bounds.x + bounds.width - radius, position.x)),
      y: Math.max(bounds.y + radius, Math.min(bounds.y + bounds.height - radius, position.y))
    }
  },

  calculateAngle(from: { x: number; y: number }, to: { x: number; y: number }): number {
    return Math.atan2(to.y - from.y, to.x - from.x)
  }
} as const
