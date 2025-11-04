export type Player = {
  id: string
  name: string
  currentGiftId: string | null
}

export type Gift = {
  id: string
  number: number
  currentOwnerId: string
  stealCount: number
  isFrozen: boolean
}

export type StealEvent = {
  timestamp: Date
  stealerId: string
  victimId: string
  giftId: string
}

export type GamePhase = 'setup' | 'playing' | 'finished'

export type GameState = {
  players: Player[]
  gifts: Gift[]
  stealHistory: StealEvent[]
  currentTurnIndex: number
  phase: GamePhase
}
