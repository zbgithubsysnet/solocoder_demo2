import { Vector2, PlayerStats } from '../types/game'

export class Bullet {
  id: number
  position: Vector2
  velocity: Vector2
  radius: number
  damage: number
  active: boolean = true
  private lifeTime: number = 2
  private timer: number = 0

  private static nextId: number = 0

  constructor(position: Vector2, angle: number, stats: PlayerStats) {
    this.id = Bullet.nextId++
    this.position = { ...position }
    this.radius = stats.bulletSize
    this.damage = stats.damage
    this.velocity = {
      x: Math.cos(angle) * stats.bulletSpeed,
      y: Math.sin(angle) * stats.bulletSpeed
    }
  }

  update(dt: number, worldBounds: { width: number; height: number }): boolean {
    this.timer += dt
    if (this.timer >= this.lifeTime) {
      this.active = false
      return false
    }

    this.position.x += this.velocity.x * dt
    this.position.y += this.velocity.y * dt

    if (
      this.position.x < 0 ||
      this.position.x > worldBounds.width ||
      this.position.y < 0 ||
      this.position.y > worldBounds.height
    ) {
      this.active = false
      return false
    }

    return true
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.save()

    ctx.fillStyle = '#FFD700'
    ctx.beginPath()
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FFF8DC'
    ctx.beginPath()
    ctx.arc(this.position.x, this.position.y, this.radius * 0.5, 0, Math.PI * 2)
    ctx.fill()

    const angle = Math.atan2(this.velocity.y, this.velocity.x)
    ctx.fillStyle = 'rgba(255, 215, 0, 0.5)'
    ctx.beginPath()
    ctx.arc(
      this.position.x - Math.cos(angle) * 5,
      this.position.y - Math.sin(angle) * 5,
      this.radius * 0.7,
      0,
      Math.PI * 2
    )
    ctx.fill()

    ctx.restore()
  }
}
