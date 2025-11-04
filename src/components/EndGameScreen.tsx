import type { GameState } from '../types/game'

type EndGameScreenProps = {
  state: GameState
  onNewGame: () => void
}

export function EndGameScreen({ state, onNewGame }: EndGameScreenProps) {
  const getPlayerName = (playerId: string) => {
    return state.players.find((p) => p.id === playerId)?.name || 'Unknown'
  }

  const getGiftNumber = (giftId: string) => {
    return state.gifts.find((g) => g.id === giftId)?.number || 0
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Game Complete!
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Thanks for playing White Elephant
        </p>

        {/* Final Ownership */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Final Gifts</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {state.players.map((player) => (
              <div
                key={player.id}
                className="border border-gray-300 rounded-lg p-4 bg-gray-50"
              >
                <div className="font-semibold text-lg">{player.name}</div>
                <div className="text-gray-600">
                  Gift #{player.currentGiftId ? getGiftNumber(player.currentGiftId) : 'None'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Steal History */}
        {state.stealHistory.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Complete Steal History
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
              <ol className="space-y-2">
                {state.stealHistory.map((event, index) => (
                  <li key={index} className="text-sm">
                    <span className="font-semibold">{getPlayerName(event.stealerId)}</span>
                    {' stole Gift #'}
                    {state.gifts.find((g) => g.id === event.giftId)?.number}
                    {' from '}
                    <span className="font-semibold">{getPlayerName(event.victimId)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* New Game Button */}
        <button
          onClick={onNewGame}
          className="w-full py-3 bg-green-600 text-white rounded-md font-semibold text-lg hover:bg-green-700"
        >
          Start New Game
        </button>
      </div>
    </div>
  )
}
