export class DeterministicRandom {
  private seed: number
  private state: number

  constructor(seed: number = 12345) {
    this.seed = seed
    this.state = seed >>> 0
  }

  next(): number {
    this.state = (this.state * 1664525 + 1013904223) >>> 0
    return this.state / 0xFFFFFFFF
  }

  nextRange(min: number, max: number): number {
    return min + this.next() * (max - min)
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.nextRange(min, max + 1))
  }

  nextFromArray<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length - 1)]
  }

  reset(): void {
    this.state = this.seed >>> 0
  }

  setSeed(seed: number): void {
    this.seed = seed
    this.state = seed >>> 0
  }
}

let globalRandom: DeterministicRandom | null = null

export function setGlobalRandomSeed(seed: number): void {
  globalRandom = new DeterministicRandom(seed)
}

export function getGlobalRandom(): DeterministicRandom {
  if (!globalRandom) {
    globalRandom = new DeterministicRandom(Date.now())
  }
  return globalRandom
}

export function deterministicRandom(): number {
  return getGlobalRandom().next()
}
