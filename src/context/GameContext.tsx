import { createContext, useContext, useReducer, ReactNode } from 'react'
import type { GameState } from '../types/game'
import { handleOpenGift, handleStealGift } from '../logic/actions'

type GameAction =
  | { type: 'INITIALIZE_GAME'; playerNames: string[] }
  | { type: 'OPEN_GIFT' }
  | { type: 'STEAL_GIFT'; giftId: string }
  | { type: 'RESET_GAME' }

const initialState: GameState = {
  players: [],
  gifts: [],
  stealHistory: [],
  currentTurnIndex: 0,
  phase: 'setup',
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'INITIALIZE_GAME': {
      const shuffled = [...action.playerNames].sort(() => Math.random() - 0.5)
      const players = shuffled.map((name, index) => ({
        id: `p${index + 1}`,
        name,
        currentGiftId: null,
      }))
      return {
        ...initialState,
        players,
        phase: 'playing',
      }
    }

    case 'OPEN_GIFT': {
      const newState = handleOpenGift(state)
      const allPlayersHaveGifts = newState.players.every((p) => p.currentGiftId !== null)
      return {
        ...newState,
        phase: allPlayersHaveGifts ? 'finished' : 'playing',
      }
    }

    case 'STEAL_GIFT': {
      const newState = handleStealGift(state, action.giftId)
      const allPlayersHaveGifts = newState.players.every((p) => p.currentGiftId !== null)
      return {
        ...newState,
        phase: allPlayersHaveGifts ? 'finished' : 'playing',
      }
    }

    case 'RESET_GAME':
      return initialState

    default:
      return state
  }
}

type GameContextType = {
  state: GameState
  initializeGame: (playerNames: string[]) => void
  openGift: () => void
  stealGift: (giftId: string) => void
  resetGame: () => void
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  const initializeGame = (playerNames: string[]) => {
    dispatch({ type: 'INITIALIZE_GAME', playerNames })
  }

  const openGift = () => {
    dispatch({ type: 'OPEN_GIFT' })
  }

  const stealGift = (giftId: string) => {
    dispatch({ type: 'STEAL_GIFT', giftId })
  }

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' })
  }

  return (
    <GameContext.Provider
      value={{ state, initializeGame, openGift, stealGift, resetGame }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within GameProvider')
  }
  return context
}
