import { useState } from 'react'

type SetupScreenProps = {
  onStartGame: (playerNames: string[]) => void
}

export function SetupScreen({ onStartGame }: SetupScreenProps) {
  const [playerName, setPlayerName] = useState('')
  const [players, setPlayers] = useState<string[]>([])

  const handleAddPlayer = () => {
    if (playerName.trim()) {
      setPlayers([...players, playerName.trim()])
      setPlayerName('')
    }
  }

  const handleRemovePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index))
  }

  const handleStartGame = () => {
    if (players.length >= 3) {
      onStartGame(players)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddPlayer()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 to-green-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
          White Elephant
        </h1>
        <p className="text-center text-gray-600 mb-6">Gift Exchange</p>

        <div className="mb-6">
          <label htmlFor="player-name" className="block text-sm font-medium text-gray-700 mb-2">
            Add Player Name
          </label>
          <div className="flex gap-2">
            <input
              id="player-name"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Enter name"
            />
            <button
              onClick={handleAddPlayer}
              disabled={!playerName.trim()}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Add Player
            </button>
          </div>
        </div>

        {players.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">
              Players ({players.length})
            </h2>
            <ul className="space-y-2">
              {players.map((player, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded"
                >
                  <span className="text-gray-800">{player}</span>
                  <button
                    onClick={() => handleRemovePlayer(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={handleStartGame}
          disabled={players.length < 3}
          className="w-full py-3 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Start Game
        </button>

        {players.length < 3 && (
          <p className="text-sm text-gray-500 text-center mt-2">
            Add at least 3 players to start
          </p>
        )}
      </div>
    </div>
  )
}
