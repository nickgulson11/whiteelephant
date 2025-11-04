import { useState } from 'react'
import type { GameState } from '../types/game'
import { canStealGift } from '../logic/validation'

type GameScreenProps = {
  state: GameState
  onOpenGift: () => void
  onStealGift: (giftId: string) => void
}

export function GameScreen({ state, onOpenGift, onStealGift }: GameScreenProps) {
  const [showStealModal, setShowStealModal] = useState(false)

  const currentPlayer = state.players[state.currentTurnIndex]
  const stealableGifts = state.gifts.filter((gift) =>
    canStealGift(gift, currentPlayer, null)
  )

  const handleStealClick = () => {
    if (stealableGifts.length > 0) {
      setShowStealModal(true)
    }
  }

  const handleSelectGift = (giftId: string) => {
    onStealGift(giftId)
    setShowStealModal(false)
  }

  const getPlayerName = (playerId: string) => {
    return state.players.find((p) => p.id === playerId)?.name || 'Unknown'
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Current Turn Panel */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
            It's {currentPlayer.name}'s Turn!
          </h2>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onOpenGift}
              className="px-6 py-3 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700"
            >
              Open New Gift
            </button>
            <button
              onClick={handleStealClick}
              disabled={stealableGifts.length === 0}
              className="px-6 py-3 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Steal a Gift
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Gift Status Board */}
          <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Gifts ({state.gifts.length} opened, {state.players.length - state.gifts.length} wrapped)
            </h3>
            {state.gifts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No gifts opened yet</p>
            ) : (
              <div className="grid gap-3">
                {state.gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className={`border rounded-lg p-4 ${
                      gift.isFrozen ? 'bg-gray-100 border-gray-400' : 'bg-white border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-lg">Gift #{gift.number}</span>
                        <p className="text-gray-600">Owner: {getPlayerName(gift.currentOwnerId)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">
                          Steals: {gift.stealCount}/3
                        </p>
                        {gift.isFrozen && (
                          <span className="inline-block px-2 py-1 bg-gray-300 text-gray-700 text-xs rounded mt-1">
                            🔒 Frozen
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Steal History Log */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Steal History</h3>
            {state.stealHistory.length === 0 ? (
              <p className="text-gray-500 text-sm">No steals yet</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {[...state.stealHistory].reverse().map((event, index) => (
                  <div key={index} className="text-sm bg-gray-50 p-2 rounded">
                    <span className="font-semibold">{getPlayerName(event.stealerId)}</span>
                    {' stole Gift #'}
                    {state.gifts.find((g) => g.id === event.giftId)?.number}
                    {' from '}
                    <span className="font-semibold">{getPlayerName(event.victimId)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Steal Modal */}
      {showStealModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">Choose a Gift to Steal</h3>
            <div className="space-y-2 mb-4">
              {stealableGifts.map((gift) => (
                <button
                  key={gift.id}
                  onClick={() => handleSelectGift(gift.id)}
                  className="w-full text-left p-3 border border-gray-300 rounded hover:bg-gray-50"
                >
                  <div className="font-semibold">Gift #{gift.number}</div>
                  <div className="text-sm text-gray-600">
                    From: {getPlayerName(gift.currentOwnerId)} | Steals: {gift.stealCount}/3
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowStealModal(false)}
              className="w-full py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
