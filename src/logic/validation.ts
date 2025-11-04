import type { Gift, Player } from '../types/game'

export function canStealGift(
  gift: Gift,
  currentPlayer: Player,
  justStolenGiftId: string | null
): boolean {
  if (gift.isFrozen) return false
  if (gift.currentOwnerId === currentPlayer.id) return false
  if (justStolenGiftId === gift.id) return false
  return true
}
