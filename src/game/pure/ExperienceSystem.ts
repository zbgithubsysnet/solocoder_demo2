export interface ExperienceSystemState {
  experience: number
  experienceToLevel: number
  level: number
}

export interface ExperienceSystemConfig {
  baseExpToLevel: number
  expMultiplier: number
}

export const ExperienceSystem = {
  create(config: ExperienceSystemConfig = { baseExpToLevel: 100, expMultiplier: 1.5 }): ExperienceSystemState {
    return {
      experience: 0,
      experienceToLevel: config.baseExpToLevel,
      level: 1
    }
  },

  addExperience(
    state: ExperienceSystemState,
    amount: number,
    config: ExperienceSystemConfig = { baseExpToLevel: 100, expMultiplier: 1.5 }
  ): { state: ExperienceSystemState; levelsGained: number } {
    let newState = { ...state }
    let levelsGained = 0

    newState.experience += amount

    while (newState.experience >= newState.experienceToLevel) {
      newState.experience -= newState.experienceToLevel
      newState.level++
      newState.experienceToLevel = Math.floor(newState.experienceToLevel * config.expMultiplier)
      levelsGained++
    }

    return { state: newState, levelsGained }
  },

  getProgress(state: ExperienceSystemState): number {
    return state.experience / state.experienceToLevel
  }
} as const
