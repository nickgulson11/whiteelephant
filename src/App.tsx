import { useGame } from './context/GameContext'
import { SetupScreen } from './components/SetupScreen'
import { GameScreen } from './components/GameScreen'
import { EndGameScreen } from './components/EndGameScreen'

function App() {
  const { state, initializeGame, openGift, stealGift, resetGame } = useGame()

  if (state.phase === 'setup') {
    return <SetupScreen onStartGame={initializeGame} />
  }

  if (state.phase === 'finished') {
    return <EndGameScreen state={state} onNewGame={resetGame} />
  }

  return (
    <GameScreen
      state={state}
      onOpenGift={openGift}
      onStealGift={stealGift}
    />
  )
}

export default App
