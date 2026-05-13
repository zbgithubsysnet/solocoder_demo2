import { Vector2, MonsterStats } from '../types/game'

export class Monster {
  id: number
  position: Vector2
  velocity: Vector2
  radius: number
  stats: MonsterStats
  active: boolean = true
  private type: 'slime' | 'bat' | 'skeleton'
  private animationFrame: number = 0
  private animationTimer: number = 0

  private static nextId: number = 0

  constructor(position: Vector2, type: 'slime' | 'bat' | 'skeleton' = 'slime', playerLevel: number = 1) {
    this.id = Monster.nextId++
    this.position = { ...position }
    this.velocity = { x: 0, y: 0 }
    this.type = type

    const levelMultiplier = 1 + (playerLevel - 1) * 0.1

    switch (type) {
      case 'slime':
        this.stats = {
          health: 30 * levelMultiplier,
          maxHealth: 30 * levelMultiplier,
          speed: 80,
          damage: 10 * levelMultiplier,
          radius: 16,
          experienceReward: 15
        }
        break
      case 'bat':
        this.stats = {
          health: 15 * levelMultiplier,
          maxHealth: 15 * levelMultiplier,
          speed: 140,
          damage: 8 * levelMultiplier,
          radius: 12,
          experienceReward: 20
        }
        break
      case 'skeleton':
        this.stats = {
          health: 60 * levelMultiplier,
          maxHealth: 60 * levelMultiplier,
          speed: 60,
          damage: 20 * levelMultiplier,
          radius: 20,
          experienceReward: 30
        }
        break
    }

    this.radius = this.stats.radius
  }

  takeDamage(damage: number): boolean {
    this.stats.health -= damage
    return this.stats.health <= 0
  }

  update(dt: number, playerPosition: Vector2) {
    this.animationTimer += dt
    if (this.animationTimer > 0.15) {
      this.animationTimer = 0
      this.animationFrame = (this.animationFrame + 1) % 2
    }

    const dx = playerPosition.x - this.position.x
    const dy = playerPosition.y - this.position.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance > 0) {
      const moveX = (dx / distance) * this.stats.speed
      const moveY = (dy / distance) * this.stats.speed
      this.velocity.x = moveX
      this.velocity.y = moveY
    }

    this.position.x += this.velocity.x * dt
    this.position.y += this.velocity.y * dt
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.save()
    ctx.translate(this.position.x, this.position.y)

    switch (this.type) {
      case 'slime':
        this.drawSlime(ctx)
        break
      case 'bat':
        this.drawBat(ctx)
        break
      case 'skeleton':
        this.drawSkeleton(ctx)
        break
    }

    const healthPercent = this.stats.health / this.stats.maxHealth
    if (healthPercent < 1) {
      const barWidth = 30
      const barHeight = 4
      ctx.fillStyle = '#333'
      ctx.fillRect(-barWidth / 2, -this.radius - 10, barWidth, barHeight)
      ctx.fillStyle = healthPercent > 0.5 ? '#00FF00' : healthPercent > 0.25 ? '#FFFF00' : '#FF0000'
      ctx.fillRect(-barWidth / 2, -this.radius - 10, barWidth * healthPercent, barHeight)
    }

    ctx.restore()
  }

  private drawSlime(ctx: CanvasRenderingContext2D) {
    const px = 2
    const bounce = this.animationFrame === 0 ? 0 : -2

    ctx.fillStyle = '#7FFF00'
    ctx.fillRect(-6 * px, -4 * px + bounce, 12 * px, 8 * px)
    ctx.fillRect(-5 * px, -6 * px + bounce, 10 * px, 2 * px)
    ctx.fillRect(-5 * px, 4 * px + bounce, 10 * px, 2 * px)

    ctx.fillStyle = '#98FB98'
    ctx.fillRect(-4 * px, -5 * px + bounce, 4 * px, 2 * px)

    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(-3 * px, -2 * px + bounce, 2 * px, 2 * px)
    ctx.fillRect(1 * px, -2 * px + bounce, 2 * px, 2 * px)

    ctx.fillStyle = '#000000'
    ctx.fillRect(-2 * px, -1 * px + bounce, 1 * px, 1 * px)
    ctx.fillRect(2 * px, -1 * px + bounce, 1 * px, 1 * px)
  }

  private drawBat(ctx: CanvasRenderingContext2D) {
    const px = 2
    const wingOffset = this.animationFrame === 0 ? 0 : -2

    ctx.fillStyle = '#4B0082'
    ctx.fillRect(-2 * px, -2 * px, 4 * px, 4 * px)
    ctx.fillRect(-1 * px, -3 * px, 2 * px, 1 * px)
    ctx.fillRect(-1 * px, 2 * px, 2 * px, 1 * px)

    ctx.fillStyle = '#8B008B'
    ctx.fillRect(-8 * px, -2 * px + wingOffset, 6 * px, 2 * px)
    ctx.fillRect(2 * px, -2 * px + wingOffset, 6 * px, 2 * px)
    ctx.fillRect(-7 * px, 0 * px + wingOffset, 4 * px, 2 * px)
    ctx.fillRect(3 * px, 0 * px + wingOffset, 4 * px, 2 * px)

    ctx.fillStyle = '#FF0000'
    ctx.fillRect(-1 * px, -1 * px, 1 * px, 1 * px)
    ctx.fillRect(0 * px, -1 * px, 1 * px, 1 * px)
  }

  private drawSkeleton(ctx: CanvasRenderingContext2D) {
    const px = 2
    const walkOffset = this.animationFrame === 0 ? 0 : 1

    ctx.fillStyle = '#F5F5DC'
    ctx.fillRect(-3 * px, -6 * px, 6 * px, 6 * px)
    ctx.fillRect(-2 * px, 0 * px, 4 * px, 6 * px)

    ctx.fillStyle = '#DCDCDC'
    ctx.fillRect(-1 * px, 6 * px, 1 * px, 3 * px)
    ctx.fillRect(0 * px, 6 * px, 1 * px, 3 * px)

    ctx.fillStyle = '#2C2C2C'
    ctx.fillRect(-2 * px, -4 * px, 2 * px, 2 * px)
    ctx.fillRect(0 * px, -4 * px, 2 * px, 2 * px)
    ctx.fillRect(-1 * px, -1 * px, 2 * px, 1 * px)
  }
}
