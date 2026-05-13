import { Vector2 } from '../types/game'

export class ExperienceOrb {
  id: number
  position: Vector2
  velocity: Vector2
  radius: number = 8
  value: number
  active: boolean = true
  private pulseTimer: number = 0
  private attractSpeed: number = 0

  private static nextId: number = 0

  constructor(position: Vector2, value: number) {
    this.id = ExperienceOrb.nextId++
    this.position = { ...position }
    this.velocity = { x: 0, y: 0 }
    this.value = value

    const angle = Math.random() * Math.PI * 2
    const speed = 100 + Math.random() * 100
    this.velocity.x = Math.cos(angle) * speed
    this.velocity.y = Math.sin(angle) * speed
  }

  update(dt: number, playerPosition: Vector2, attractRadius: number = 100) {
    const dx = playerPosition.x - this.position.x
    const dy = playerPosition.y - this.position.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance < attractRadius) {
      const attractForce = (1 - distance / attractRadius) * 500
      this.velocity.x += (dx / distance) * attractForce * dt
      this.velocity.y += (dy / distance) * attractForce * dt
      this.attractSpeed = Math.min(this.attractSpeed + 10 * dt, 1)
    } else {
      this.velocity.x *= Math.pow(0.8, dt * 60)
      this.velocity.y *= Math.pow(0.8, dt * 60)
      this.attractSpeed = Math.max(0, this.attractSpeed - 5 * dt)
    }

    const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2)
    const maxSpeed = 400
    if (speed > maxSpeed) {
      const scale = maxSpeed / speed
      this.velocity.x *= scale
      this.velocity.y *= scale
    }

    this.position.x += this.velocity.x * dt
    this.position.y += this.velocity.y * dt

    this.pulseTimer += dt
  }

  canPickup(playerPosition: Vector2, playerRadius: number): boolean {
    const dx = playerPosition.x - this.position.x
    const dy = playerPosition.y - this.position.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < playerRadius + this.radius
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.save()
    ctx.translate(this.position.x, this.position.y)

    const pulse = 1 + Math.sin(this.pulseTimer * 5) * 0.2
    const glowSize = this.radius * 1.5 * pulse

    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, glowSize)
    gradient.addColorStop(0, 'rgba(0, 191, 255, 0.8)')
    gradient.addColorStop(0.5, 'rgba(0, 191, 255, 0.3)')
    gradient.addColorStop(1, 'rgba(0, 191, 255, 0)')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(0, 0, glowSize, 0, Math.PI * 2)
    ctx.fill()

    const px = 2
    ctx.fillStyle = '#00BFFF'
    ctx.fillRect(-2 * px, -2 * px, 4 * px, 4 * px)
    ctx.fillRect(-1 * px, -3 * px, 2 * px, 1 * px)
    ctx.fillRect(-1 * px, 2 * px, 2 * px, 1 * px)
    ctx.fillRect(-3 * px, -1 * px, 1 * px, 2 * px)
    ctx.fillRect(2 * px, -1 * px, 1 * px, 2 * px)

    ctx.fillStyle = '#87CEEB'
    ctx.fillRect(-1 * px, -1 * px, 2 * px, 1 * px)

    ctx.restore()
  }
}
