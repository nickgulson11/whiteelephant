import type { GameState, Gift, StealEvent } from '../types/game'

export function handleOpenGift(state: GameState): GameState {
  const currentPlayer = state.players[state.currentTurnIndex]
  const nextGiftNumber = state.gifts.length + 1

  const newGift: Gift = {
    id: `g${nextGiftNumber}`,
    number: nextGiftNumber,
    currentOwnerId: currentPlayer.id,
    stealCount: 0,
    isFrozen: false,
  }

  const updatedPlayers = state.players.map((player) =>
    player.id === currentPlayer.id
      ? { ...player, currentGiftId: newGift.id }
      : player
  )

  return {
    ...state,
    gifts: [...state.gifts, newGift],
    players: updatedPlayers,
    currentTurnIndex: state.currentTurnIndex + 1,
  }
}

export function handleStealGift(state: GameState, giftId: string): GameState {
  const currentPlayer = state.players[state.currentTurnIndex]
  const gift = state.gifts.find((g) => g.id === giftId)

  if (!gift) {
    throw new Error(`Gift ${giftId} not found`)
  }

  const victimId = gift.currentOwnerId
  const newStealCount = gift.stealCount + 1
  const shouldFreeze = newStealCount >= 3

  const stealEvent: StealEvent = {
    timestamp: new Date(),
    stealerId: currentPlayer.id,
    victimId,
    giftId,
  }

  const updatedGifts = state.gifts.map((g) =>
    g.id === giftId
      ? {
          ...g,
          currentOwnerId: currentPlayer.id,
          stealCount: newStealCount,
          isFrozen: shouldFreeze,
        }
      : g
  )

  const updatedPlayers = state.players.map((player) => {
    if (player.id === currentPlayer.id) {
      return { ...player, currentGiftId: giftId }
    }
    if (player.id === victimId) {
      return { ...player, currentGiftId: null }
    }
    return player
  })

  return {
    ...state,
    gifts: updatedGifts,
    players: updatedPlayers,
    stealHistory: [...state.stealHistory, stealEvent],
    currentTurnIndex: state.currentTurnIndex + 1,
  }
}
