export interface CombatStats {
  health: number
  maxHealth: number
  damage: number
  radius: number
}

export interface CombatState {
  attacker: CombatStats
  defender: CombatStats
  distance: number
}

export const CombatSystem = {
  canAttack(state: CombatState): boolean {
    const attackRange = state.attacker.radius + state.defender.radius
    return state.distance <= attackRange
  },

  calculateDamage(attackerDamage: number, defenderDefense: number = 0): number {
    return Math.max(0, attackerDamage - defenderDefense)
  },

  applyDamage(stats: CombatStats, damage: number): CombatStats {
    return {
      ...stats,
      health: Math.max(0, stats.health - damage)
    }
  },

  isDead(stats: CombatStats): boolean {
    return stats.health <= 0
  },

  heal(stats: CombatStats, amount: number): CombatStats {
    return {
      ...stats,
      health: Math.min(stats.maxHealth, stats.health + amount)
    }
  }
} as const
