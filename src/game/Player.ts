import type { Vector2, PlayerStats } from '../types/game'

export type { PlayerStats as PlayerStatsData }

export class Player {
  position: Vector2
  velocity: Vector2
  radius: number = 16
  stats: PlayerStats
  private lastFireTime: number = 0
  private input: { x: number; y: number } = { x: 0, y: 0 }
  private mousePosition: Vector2 = { x: 0, y: 0 }
  private shooting: boolean = false
  private angle: number = 0
  private invincibleTime: number = 0

  constructor(position: Vector2) {
    this.position = { ...position }
    this.velocity = { x: 0, y: 0 }
    this.stats = {
      health: 100,
      maxHealth: 100,
      experience: 0,
      experienceToLevel: 100,
      level: 1,
      speed: 300,
      damage: 10,
      fireRate: 200,
      bulletSpeed: 500,
      bulletSize: 6,
      bulletCount: 1
    }
  }

  setInput(x: number, y: number) {
    const length = Math.sqrt(x * x + y * y)
    if (length > 0) {
      this.input.x = x / length
      this.input.y = y / length
    } else {
      this.input.x = 0
      this.input.y = 0
    }
  }

  setMousePosition(x: number, y: number) {
    this.mousePosition = { x, y }
  }

  setShooting(shooting: boolean) {
    this.shooting = shooting
  }

  getAngle(): number {
    return this.angle
  }

  canFire(currentTime: number): boolean {
    return this.shooting && currentTime - this.lastFireTime >= this.stats.fireRate
  }

  fire(currentTime: number): { position: Vector2; angle: number; stats: PlayerStats }[] {
    if (!this.canFire(currentTime)) return []
    this.lastFireTime = currentTime

    const bullets: { position: Vector2; angle: number; stats: PlayerStats }[] = []
    const count = this.stats.bulletCount
    const spreadAngle = count > 1 ? Math.PI / 12 : 0
    const startAngle = this.angle - (spreadAngle * (count - 1)) / 2

    for (let i = 0; i < count; i++) {
      const angle = startAngle + (spreadAngle * i)
      bullets.push({
        position: { ...this.position },
        angle,
        stats: { ...this.stats }
      })
    }
    return bullets
  }

  takeDamage(damage: number, currentTime: number): boolean {
    if (currentTime < this.invincibleTime) return false
    this.stats.health -= damage
    this.invincibleTime = currentTime + 500
    return true
  }

  addExperience(amount: number): boolean {
    this.stats.experience += amount
    if (this.stats.experience >= this.stats.experienceToLevel) {
      this.stats.experience -= this.stats.experienceToLevel
      this.stats.level++
      this.stats.experienceToLevel = Math.floor(this.stats.experienceToLevel * 1.5)
      return true
    }
    return false
  }

  applySkill(applyFn: (stats: PlayerStats) => PlayerStats) {
    this.stats = applyFn(this.stats)
  }

  update(dt: number, worldBounds: { width: number; height: number }) {
    const acceleration = this.stats.speed * 3
    const friction = 10

    this.velocity.x += this.input.x * acceleration * dt
    this.velocity.y += this.input.y * acceleration * dt

    const currentSpeed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2)
    if (currentSpeed > this.stats.speed) {
      const scale = this.stats.speed / currentSpeed
      this.velocity.x *= scale
      this.velocity.y *= scale
    }

    this.velocity.x *= Math.pow(0.9, friction * dt)
    this.velocity.y *= Math.pow(0.9, friction * dt)

    if (Math.abs(this.velocity.x) < 1) this.velocity.x = 0
    if (Math.abs(this.velocity.y) < 1) this.velocity.y = 0

    this.position.x += this.velocity.x * dt
    this.position.y += this.velocity.y * dt

    this.position.x = Math.max(this.radius, Math.min(worldBounds.width - this.radius, this.position.x))
    this.position.y = Math.max(this.radius, Math.min(worldBounds.height - this.radius, this.position.y))

    this.angle = Math.atan2(
      this.mousePosition.y - this.position.y,
      this.mousePosition.x - this.position.x
    )
  }

  render(ctx: CanvasRenderingContext2D, currentTime: number) {
    ctx.save()
    ctx.translate(this.position.x, this.position.y)
    ctx.rotate(this.angle)

    const invincible = currentTime < this.invincibleTime
    if (invincible && Math.floor(currentTime / 100) % 2 === 0) {
      ctx.globalAlpha = 0.5
    }

    this.drawPixelPlayer(ctx)
    ctx.restore()
  }

  private drawPixelPlayer(ctx: CanvasRenderingContext2D) {
    const px = 2

    ctx.fillStyle = '#4A90D9'
    ctx.fillRect(-6 * px, -5 * px, 10 * px, 10 * px)

    ctx.fillStyle = '#3A7BC8'
    ctx.fillRect(-6 * px, -5 * px, 2 * px, 10 * px)
    ctx.fillRect(2 * px, -5 * px, 2 * px, 10 * px)
    ctx.fillRect(-6 * px, 3 * px, 10 * px, 2 * px)

    ctx.fillStyle = '#FFD93D'
    ctx.fillRect(6 * px, -2 * px, 4 * px, 4 * px)

    ctx.fillStyle = '#2C2C2C'
    ctx.fillRect(-1 * px, -3 * px, 2 * px, 2 * px)
    ctx.fillRect(3 * px, -3 * px, 2 * px, 2 * px)
  }

  getStats(): PlayerStats {
    return { ...this.stats }
  }
}
