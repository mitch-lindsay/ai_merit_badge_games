import { useState, useCallback, useEffect } from 'react'
import { scenarios } from './data/scenarios'
import whatWouldYouDoData from './data/whatWouldYouDo.json'
import GameSelectScreen from './components/GameSelectScreen'
import StartScreen from './components/StartScreen'
import GameScreen from './components/GameScreen'
import ResultScreen from './components/ResultScreen'
import FinalScore from './components/FinalScore'
import WhatWouldYouDoStartScreen from './components/WhatWouldYouDoStartScreen'
import WhatWouldYouDoScenarioScreen from './components/WhatWouldYouDoScenarioScreen'
import WhatWouldYouDoCompleteScreen from './components/WhatWouldYouDoCompleteScreen'
import { saveGameState, loadGameState, clearGameState } from './utils/aiOrNotStorage'

const whatWouldYouDoScenarios = whatWouldYouDoData.scenarios
const scenariosById = Object.fromEntries(scenarios.map((s) => [s.id, s]))

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function App() {
  const [selectedGame, setSelectedGame] = useState(null) // null | 'ai-or-not' | 'what-would-you-do'

  // AI or Not state
  const [gameState, setGameState] = useState('start') // start | playing | result | finished
  const [currentScenario, setCurrentScenario] = useState(null)
  const [scenarioQueue, setScenarioQueue] = useState([])
  const [answers, setAnswers] = useState({}) // { [scenarioId]: { guess, isCorrect } }
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [lastGuess, setLastGuess] = useState(null)
  const [gameLength, setGameLength] = useState(10)
  const [reviewingFromFinished, setReviewingFromFinished] = useState(false)

  // What Would You Do state
  const [wwydScenarioQueue, setWwydScenarioQueue] = useState([])
  const [wwydScenarioIndex, setWwydScenarioIndex] = useState(0)
  const [wwydGameLength, setWwydGameLength] = useState(0)

  const selectGame = useCallback((game) => {
    setSelectedGame(game)
    setGameState('start')
    setCurrentScenario(null)
    setScenarioQueue([])
    setAnswers({})
    setScore({ correct: 0, total: 0 })
    setLastGuess(null)
    setWwydScenarioQueue([])
    setWwydScenarioIndex(0)
  }, [])

  const backToGames = useCallback(() => {
    setSelectedGame(null)
    setGameState('start')
    setCurrentScenario(null)
    setScenarioQueue([])
    setAnswers({})
    setScore({ correct: 0, total: 0 })
    setLastGuess(null)
    setWwydScenarioQueue([])
    setWwydScenarioIndex(0)
  }, [])

  const startAiOrNotGame = useCallback((length = 10) => {
    clearGameState()
    const shuffled = shuffleArray(scenarios)
    const queue = shuffled.slice(0, Math.min(length, scenarios.length))
    setGameLength(queue.length)
    setScenarioQueue(queue)
    setAnswers({})
    setCurrentScenario(queue[0])
    setScore({ correct: 0, total: 0 })
    setLastGuess(null)
    setGameState('playing')
  }, [])

  const restoreAiOrNotGame = useCallback(() => {
    const saved = loadGameState(scenariosById)
    if (!saved) return

    setScenarioQueue(saved.scenarioQueue)
    setAnswers(saved.answers)
    setScore(saved.score)
    setGameLength(saved.scenarioQueue.length)

    const firstUnansweredIndex = saved.scenarioQueue.findIndex((s) => !saved.answers[s.id])
    if (firstUnansweredIndex >= 0) {
      const scenario = saved.scenarioQueue[firstUnansweredIndex]
      setCurrentScenario(scenario)
      setLastGuess(null)
      setGameState('playing')
    } else {
      const lastScenario = saved.scenarioQueue[saved.scenarioQueue.length - 1]
      setCurrentScenario(lastScenario)
      setLastGuess(saved.answers[lastScenario.id])
      setGameState('result')
    }
  }, [])

  const submitGuess = useCallback((guess) => {
    if (!currentScenario) return

    const isCorrect = guess === currentScenario.answer
    const answerData = { guess, isCorrect }
    setLastGuess(answerData)
    setAnswers((prev) => {
      const next = { ...prev, [currentScenario.id]: answerData }
      return next
    })
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }))
    setGameState('result')
  }, [currentScenario])

  const nextAiOrNotScenario = useCallback(() => {
    const currentIndex = scenarioQueue.findIndex((s) => s.id === currentScenario?.id)
    const nextIndex = currentIndex + 1

    if (nextIndex >= scenarioQueue.length) {
      setGameState('finished')
      setCurrentScenario(null)
      clearGameState()
    } else {
      const nextScenario = scenarioQueue[nextIndex]
      setCurrentScenario(nextScenario)
      const nextAnswer = answers[nextScenario.id]
      setLastGuess(nextAnswer || null)
      setGameState(nextAnswer ? 'result' : 'playing')
    }
  }, [currentScenario, scenarioQueue, answers])

  const resetAiOrNotGame = useCallback(() => {
    clearGameState()
    setGameState('start')
    setCurrentScenario(null)
    setScenarioQueue([])
    setAnswers({})
    setScore({ correct: 0, total: 0 })
    setLastGuess(null)
    setReviewingFromFinished(false)
  }, [])

  const navigateToQuestionFromFinished = useCallback((index) => {
    const scenario = scenarioQueue[index]
    if (!scenario) return

    const answer = answers[scenario.id]
    if (!answer) return

    setCurrentScenario(scenario)
    setLastGuess(answer)
    setGameState('result')
    setReviewingFromFinished(true)
  }, [scenarioQueue, answers])

  const backToFinalScore = useCallback(() => {
    setGameState('finished')
    setReviewingFromFinished(false)
  }, [])

  // Persist AI or Not game state to localStorage
  useEffect(() => {
    if (selectedGame === 'ai-or-not' && scenarioQueue.length > 0 && gameState !== 'start' && gameState !== 'finished') {
      saveGameState({ scenarioQueue, answers, score })
    }
  }, [selectedGame, scenarioQueue, answers, score, gameState])

  const startWhatWouldYouDoGame = useCallback((length) => {
    const shuffled = shuffleArray(whatWouldYouDoScenarios)
    const queue = shuffled.slice(0, Math.min(length, whatWouldYouDoScenarios.length))
    setWwydGameLength(queue.length)
    setWwydScenarioQueue(queue)
    setWwydScenarioIndex(0)
    setGameState('playing')
  }, [])

  const nextWhatWouldYouDoScenario = useCallback(() => {
    if (wwydScenarioIndex + 1 >= wwydScenarioQueue.length) {
      setGameState('finished')
    } else {
      setWwydScenarioIndex((i) => i + 1)
    }
  }, [wwydScenarioIndex, wwydScenarioQueue.length])

  const resetWhatWouldYouDoGame = useCallback(() => {
    setGameState('start')
    setWwydScenarioQueue([])
    setWwydScenarioIndex(0)
  }, [])

  // Game selection
  if (!selectedGame) {
    return (
      <div className="min-h-screen bg-[#0f0f12] text-slate-200">
        <GameSelectScreen onSelectGame={selectGame} />
      </div>
    )
  }

  // AI or Not game
  if (selectedGame === 'ai-or-not') {
    return (
      <div className="min-h-screen bg-[#0f0f12] text-slate-200">
        {gameState === 'start' && (
          <StartScreen
            onStart={startAiOrNotGame}
            onResume={restoreAiOrNotGame}
            hasSavedGame={!!loadGameState(scenariosById)}
            totalScenarios={scenarios.length}
            onBack={backToGames}
          />
        )}
        {gameState === 'playing' && currentScenario && (
          <GameScreen
            scenario={currentScenario}
            onGuess={submitGuess}
            score={score}
            total={gameLength}
            onBack={backToGames}
          />
        )}
        {gameState === 'result' && currentScenario && (
          <ResultScreen
            scenario={currentScenario}
            lastGuess={lastGuess}
            score={score}
            total={gameLength}
            onNext={reviewingFromFinished ? backToFinalScore : nextAiOrNotScenario}
            nextButtonLabel={reviewingFromFinished ? 'Back to results' : undefined}
            onBack={backToGames}
          />
        )}
        {gameState === 'finished' && (
          <FinalScore
            scenarioQueue={scenarioQueue}
            answers={answers}
            score={score}
            total={gameLength}
            onSelectQuestion={navigateToQuestionFromFinished}
            onPlayAgain={resetAiOrNotGame}
            onBack={backToGames}
          />
        )}
      </div>
    )
  }

  // What Would You Do game
  if (selectedGame === 'what-would-you-do') {
    const currentWwydScenario = wwydScenarioQueue[wwydScenarioIndex]

    return (
      <div className="min-h-screen bg-[#0f0f12] text-slate-200">
        {gameState === 'start' && (
          <WhatWouldYouDoStartScreen
            onStart={startWhatWouldYouDoGame}
            totalScenarios={whatWouldYouDoScenarios.length}
            onBack={backToGames}
          />
        )}
        {gameState === 'playing' && currentWwydScenario && (
          <WhatWouldYouDoScenarioScreen
            scenario={currentWwydScenario}
            index={wwydScenarioIndex}
            total={wwydGameLength}
            onNext={nextWhatWouldYouDoScenario}
            onBack={backToGames}
          />
        )}
        {gameState === 'finished' && (
          <WhatWouldYouDoCompleteScreen
            total={wwydGameLength}
            onPlayAgain={resetWhatWouldYouDoGame}
            onBack={backToGames}
          />
        )}
      </div>
    )
  }

  return null
}

export default App
