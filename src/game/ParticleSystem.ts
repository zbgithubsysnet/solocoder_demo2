import { Vector2, Particle } from '../types/game'

export class ParticleSystem {
  private particles: Particle[] = []

  emit(
    position: Vector2,
    count: number,
    options: {
      colors: string[]
      minSpeed: number
      maxSpeed: number
      minSize: number
      maxSize: number
      minLife: number
      maxLife: number
      decay: number
    }
  ) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = options.minSpeed + Math.random() * (options.maxSpeed - options.minSpeed)
      const particle: Particle = {
        position: { ...position },
        velocity: {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed
        },
        color: options.colors[Math.floor(Math.random() * options.colors.length)],
        size: options.minSize + Math.random() * (options.maxSize - options.minSize),
        life: options.minLife + Math.random() * (options.maxLife - options.minLife),
        maxLife: options.minLife + Math.random() * (options.maxLife - options.minLife),
        decay: options.decay
      }
      this.particles.push(particle)
    }
  }

  emitHit(position: Vector2) {
    this.emit(position, 8, {
      colors: ['#FFD700', '#FFA500', '#FF8C00'],
      minSpeed: 50,
      maxSpeed: 150,
      minSize: 2,
      maxSize: 4,
      minLife: 0.2,
      maxLife: 0.4,
      decay: 3
    })
  }

  emitDeath(position: Vector2) {
    this.emit(position, 20, {
      colors: ['#FF4500', '#FF6347', '#DC143C', '#FF0000'],
      minSpeed: 80,
      maxSpeed: 200,
      minSize: 3,
      maxSize: 6,
      minLife: 0.3,
      maxLife: 0.6,
      decay: 2
    })
  }

  emitLevelUp(position: Vector2) {
    this.emit(position, 40, {
      colors: ['#00FF00', '#32CD32', '#90EE90', '#FFFF00', '#FFD700'],
      minSpeed: 100,
      maxSpeed: 250,
      minSize: 4,
      maxSize: 8,
      minLife: 0.5,
      maxLife: 1.0,
      decay: 1.5
    })
  }

  emitExpPickup(position: Vector2) {
    this.emit(position, 5, {
      colors: ['#00BFFF', '#1E90FF', '#87CEEB'],
      minSpeed: 40,
      maxSpeed: 80,
      minSize: 2,
      maxSize: 3,
      minLife: 0.2,
      maxLife: 0.3,
      decay: 3
    })
  }

  update(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.position.x += p.velocity.x * dt
      p.position.y += p.velocity.y * dt
      p.velocity.x *= Math.pow(0.95, dt * 60)
      p.velocity.y *= Math.pow(0.95, dt * 60)
      p.life -= dt * p.decay
      if (p.life <= 0) {
        this.particles.splice(i, 1)
      }
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife)
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(p.position.x, p.position.y, p.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  clear() {
    this.particles = []
  }
}
