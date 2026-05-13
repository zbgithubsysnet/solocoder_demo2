import { Player, PlayerStatsData } from './Player'
import { Monster } from './Monster'
import { Bullet } from './Bullet'
import { ExperienceOrb } from './ExperienceOrb'
import { ParticleSystem } from './ParticleSystem'
import { getRandomSkills } from './Skills'
import { GameState, Skill } from '../types/game'
import { Collision } from './pure/Collision'
import { ExperienceSystem } from './pure/ExperienceSystem'
import { CombatSystem } from './pure/CombatSystem'
import { Physics } from './pure/Physics'
import { DeterministicRandom, getGlobalRandom, setGlobalRandomSeed } from './pure/Random'

export interface GameCallbacks {
  onStateChange: (state: GameState) => void
  onStatsUpdate: (stats: PlayerStatsData) => void
  onLevelUp: (skills: Skill[]) => void
}

export class GameEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private player: Player
  private monsters: Monster[] = []
  private bullets: Bullet[] = []
  private experienceOrbs: ExperienceOrb[] = []
  private particleSystem: ParticleSystem = new ParticleSystem()

  private gameState: GameState = 'menu'
  private lastTime: number = 0
  private animationId: number | null = null
  private callbacks: GameCallbacks

  private keys: Set<string> = new Set()
  private mouseX: number = 0
  private mouseY: number = 0
  private mouseDown: boolean = false

  private spawnTimer: number = 0
  private gameTime: number = 0
  private difficulty: number = 1

  private worldWidth: number = 1280
  private worldHeight: number = 720
  private rng: DeterministicRandom = getGlobalRandom()

  private boundHandleResize: () => void
  private boundHandleKeyDown: (e: KeyboardEvent) => void
  private boundHandleKeyUp: (e: KeyboardEvent) => void
  private boundHandleMouseMove: (e: MouseEvent) => void
  private boundHandleMouseDown: (e: MouseEvent) => void
  private boundHandleMouseUp: (e: MouseEvent) => void
  private boundHandleContextMenu: (e: MouseEvent) => void

  constructor(canvas: HTMLCanvasElement, callbacks: GameCallbacks) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.callbacks = callbacks

    this.player = new Player({
      x: this.worldWidth / 2,
      y: this.worldHeight / 2
    })

    this.boundHandleResize = this.handleResize.bind(this)
    this.boundHandleKeyDown = this.handleKeyDown.bind(this)
    this.boundHandleKeyUp = this.handleKeyUp.bind(this)
    this.boundHandleMouseMove = this.handleMouseMove.bind(this)
    this.boundHandleMouseDown = this.handleMouseDown.bind(this)
    this.boundHandleMouseUp = this.handleMouseUp.bind(this)
    this.boundHandleContextMenu = this.handleContextMenu.bind(this)

    this.setupInput()
    this.resize()
  }

  private resize() {
    const parent = this.canvas.parentElement
    if (parent) {
      this.canvas.width = parent.clientWidth
      this.canvas.height = parent.clientHeight
    } else {
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
    }

    const scaleX = this.canvas.width / this.worldWidth
    const scaleY = this.canvas.height / this.worldHeight
    const scale = Math.min(scaleX, scaleY)

    const offsetX = (this.canvas.width - this.worldWidth * scale) / 2
    const offsetY = (this.canvas.height - this.worldHeight * scale) / 2

    this.ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY)
    this.ctx.imageSmoothingEnabled = false
  }

  private handleResize() {
    this.resize()
  }

  private handleKeyDown(e: KeyboardEvent) {
    this.keys.add(e.key.toLowerCase())
    if (e.key === 'Escape' && this.gameState === 'playing') {
      this.pause()
    } else if (e.key === 'Escape' && this.gameState === 'paused') {
      this.resume()
    }
  }

  private handleKeyUp(e: KeyboardEvent) {
    this.keys.delete(e.key.toLowerCase())
  }

  private handleMouseMove(e: MouseEvent) {
    this.mouseX = e.clientX
    this.mouseY = e.clientY
  }

  private handleMouseDown(e: MouseEvent) {
    if (e.button === 0) {
      this.mouseDown = true
    }
  }

  private handleMouseUp(e: MouseEvent) {
    if (e.button === 0) {
      this.mouseDown = false
    }
  }

  private handleContextMenu(e: MouseEvent) {
    e.preventDefault()
  }

  private setupInput() {
    window.addEventListener('resize', this.boundHandleResize)
    window.addEventListener('keydown', this.boundHandleKeyDown)
    window.addEventListener('keyup', this.boundHandleKeyUp)
    this.canvas.addEventListener('mousemove', this.boundHandleMouseMove)
    this.canvas.addEventListener('mousedown', this.boundHandleMouseDown)
    this.canvas.addEventListener('mouseup', this.boundHandleMouseUp)
    this.canvas.addEventListener('contextmenu', this.boundHandleContextMenu)
  }

  private removeInput() {
    window.removeEventListener('resize', this.boundHandleResize)
    window.removeEventListener('keydown', this.boundHandleKeyDown)
    window.removeEventListener('keyup', this.boundHandleKeyUp)
    if (this.canvas) {
      this.canvas.removeEventListener('mousemove', this.boundHandleMouseMove)
      this.canvas.removeEventListener('mousedown', this.boundHandleMouseDown)
      this.canvas.removeEventListener('mouseup', this.boundHandleMouseUp)
      this.canvas.removeEventListener('contextmenu', this.boundHandleContextMenu)
    }
  }

  private screenToWorld(screenX: number, screenY: number): { x: number; y: number } {
    const scaleX = this.canvas.width / this.worldWidth
    const scaleY = this.canvas.height / this.worldHeight
    const scale = Math.min(scaleX, scaleY)

    const offsetX = (this.canvas.width - this.worldWidth * scale) / 2
    const offsetY = (this.canvas.height - this.worldHeight * scale) / 2

    return {
      x: (screenX - offsetX) / scale,
      y: (screenY - offsetY) / scale
    }
  }

  start() {
    this.gameState = 'playing'
    this.callbacks.onStateChange(this.gameState)
    this.callbacks.onStatsUpdate(this.player.getStats())
    this.lastTime = performance.now()
    this.gameLoop(this.lastTime)
  }

  pause() {
    this.gameState = 'paused'
    this.callbacks.onStateChange(this.gameState)
  }

  resume() {
    this.gameState = 'playing'
    this.callbacks.onStateChange(this.gameState)
  }

  restart() {
    this.player = new Player({
      x: this.worldWidth / 2,
      y: this.worldHeight / 2
    })
    this.monsters = []
    this.bullets = []
    this.experienceOrbs = []
    this.particleSystem.clear()
    this.spawnTimer = 0
    this.gameTime = 0
    this.difficulty = 1
    this.start()
  }

  selectSkill(skill: Skill) {
    this.player.applySkill(skill.apply)
    this.particleSystem.emitLevelUp({ ...this.player.position })
    this.gameState = 'playing'
    this.callbacks.onStateChange(this.gameState)
    this.callbacks.onStatsUpdate(this.player.getStats())
  }

  private gameLoop = (currentTime: number) => {
    const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1)
    this.lastTime = currentTime

    if (this.gameState === 'playing') {
      this.update(dt, currentTime)
    }

    this.render()
    this.animationId = requestAnimationFrame(this.gameLoop)
  }

  private update(dt: number, currentTime: number) {
    this.gameTime += dt
    this.difficulty = 1 + Math.floor(this.gameTime / 30)

    this.updateInput()

    this.player.update(dt, { width: this.worldWidth, height: this.worldHeight })

    const bullets = this.player.fire(currentTime)
    for (const bullet of bullets) {
      this.bullets.push(new Bullet(bullet.position, bullet.angle, bullet.stats))
    }

    this.spawnMonsters(dt)

    for (const monster of this.monsters) {
      monster.update(dt, this.player.position)
    }

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      if (!this.bullets[i].update(dt, { width: this.worldWidth, height: this.worldHeight })) {
        this.bullets.splice(i, 1)
      }
    }

    for (const orb of this.experienceOrbs) {
      orb.update(dt, this.player.position, 150)
    }

    this.checkCollisions(currentTime)
    this.particleSystem.update(dt)

    this.callbacks.onStatsUpdate(this.player.getStats())

    if (this.player.stats.health <= 0) {
      this.gameState = 'gameOver'
      this.callbacks.onStateChange(this.gameState)
    }
  }

  private updateInput() {
    let x = 0
    let y = 0

    if (this.keys.has('w') || this.keys.has('arrowup')) y -= 1
    if (this.keys.has('s') || this.keys.has('arrowdown')) y += 1
    if (this.keys.has('a') || this.keys.has('arrowleft')) x -= 1
    if (this.keys.has('d') || this.keys.has('arrowright')) x += 1

    this.player.setInput(x, y)

    const worldMouse = this.screenToWorld(this.mouseX, this.mouseY)
    this.player.setMousePosition(worldMouse.x, worldMouse.y)
    this.player.setShooting(this.mouseDown)
  }

  private spawnMonsters(dt: number) {
    this.spawnTimer += dt
    const spawnInterval = Math.max(0.3, 1.5 - this.difficulty * 0.1)

    if (this.spawnTimer >= spawnInterval) {
      this.spawnTimer = 0

      const monsterCount = Math.min(1 + Math.floor(this.difficulty / 2), 3)
      for (let i = 0; i < monsterCount; i++) {
        this.spawnMonster()
      }
    }
  }

  private spawnMonster() {
    const side = this.rng.nextInt(0, 3)
    let x: number, y: number
    const margin = 50

    switch (side) {
      case 0:
        x = this.rng.nextRange(0, this.worldWidth)
        y = -margin
        break
      case 1:
        x = this.worldWidth + margin
        y = this.rng.nextRange(0, this.worldHeight)
        break
      case 2:
        x = this.rng.nextRange(0, this.worldWidth)
        y = this.worldHeight + margin
        break
      default:
        x = -margin
        y = this.rng.nextRange(0, this.worldHeight)
        break
    }

    const types: ('slime' | 'bat' | 'skeleton')[] = ['slime']
    if (this.difficulty >= 2) types.push('bat')
    if (this.difficulty >= 3) types.push('skeleton')

    const type = this.rng.nextFromArray(types)
    this.monsters.push(new Monster({ x, y }, type, this.player.stats.level))
  }

  private checkCollisions(currentTime: number) {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const bullet = this.bullets[i]
      if (!bullet.active) continue

      for (const monster of this.monsters) {
        if (!monster.active) continue

        if (Collision.circleCollision(
          { position: bullet.position, radius: bullet.radius },
          { position: monster.position, radius: monster.radius }
        )) {
          bullet.active = false
          this.particleSystem.emitHit({ ...bullet.position })

          const combatStats = {
            health: monster.stats.health,
            maxHealth: monster.stats.maxHealth,
            damage: monster.stats.damage,
            radius: monster.radius
          }

          const damage = CombatSystem.calculateDamage(bullet.damage)
          const afterDamage = CombatSystem.applyDamage(combatStats, damage)

          if (CombatSystem.isDead(afterDamage)) {
            monster.stats.health = 0
            monster.active = false
            this.particleSystem.emitDeath({ ...monster.position })

            const expCount = 1 + this.rng.nextInt(0, 1)
            for (let j = 0; j < expCount; j++) {
              const expValue = Math.floor(monster.stats.experienceReward / expCount)
              this.experienceOrbs.push(new ExperienceOrb({ ...monster.position }, expValue))
            }
          } else {
            monster.stats.health = afterDamage.health
          }
          break
        }
      }
    }

    for (let i = this.monsters.length - 1; i >= 0; i--) {
      if (!this.monsters[i].active) {
        this.monsters.splice(i, 1)
      }
    }

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      if (!this.bullets[i].active) {
        this.bullets.splice(i, 1)
      }
    }

    for (let i = this.experienceOrbs.length - 1; i >= 0; i--) {
      const orb = this.experienceOrbs[i]
      if (orb.canPickup(this.player.position, this.player.radius)) {
        this.particleSystem.emitExpPickup({ ...orb.position })
        const leveledUp = this.player.addExperience(orb.value)
        this.experienceOrbs.splice(i, 1)

        if (leveledUp) {
          this.gameState = 'levelUp'
          this.callbacks.onLevelUp(getRandomSkills(3))
          this.callbacks.onStateChange(this.gameState)
        }
      }
    }

    for (const monster of this.monsters) {
      if (Collision.circleCollision(
        { position: this.player.position, radius: this.player.radius },
        { position: monster.position, radius: monster.radius }
      )) {
        if (this.player.takeDamage(monster.stats.damage, currentTime)) {
          this.particleSystem.emitHit({ ...this.player.position })
        }
      }
    }
  }

  private render() {
    this.ctx.fillStyle = '#1a1a2e'
    this.ctx.fillRect(-1000, -1000, this.worldWidth + 2000, this.worldHeight + 2000)

    this.drawGrid()

    for (const orb of this.experienceOrbs) {
      orb.render(this.ctx)
    }

    for (const monster of this.monsters) {
      monster.render(this.ctx)
    }

    this.player.render(this.ctx, performance.now())

    for (const bullet of this.bullets) {
      bullet.render(this.ctx)
    }

    this.particleSystem.render(this.ctx)

    if (this.gameState === 'paused') {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
      this.ctx.fillRect(0, 0, this.worldWidth, this.worldHeight)
    }
  }

  private drawGrid() {
    this.ctx.strokeStyle = 'rgba(50, 50, 80, 0.5)'
    this.ctx.lineWidth = 1

    const gridSize = 40

    for (let x = 0; x <= this.worldWidth; x += gridSize) {
      this.ctx.beginPath()
      this.ctx.moveTo(x, 0)
      this.ctx.lineTo(x, this.worldHeight)
      this.ctx.stroke()
    }

    for (let y = 0; y <= this.worldHeight; y += gridSize) {
      this.ctx.beginPath()
      this.ctx.moveTo(0, y)
      this.ctx.lineTo(this.worldWidth, y)
      this.ctx.stroke()
    }
  }

  getState(): GameState {
    return this.gameState
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
    this.removeInput()
    this.monsters = []
    this.bullets = []
    this.experienceOrbs = []
    this.particleSystem.clear()
    this.keys.clear()
  }
}
