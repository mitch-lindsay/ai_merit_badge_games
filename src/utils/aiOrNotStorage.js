const STORAGE_KEY = 'ai-or-not-game'

export function saveGameState({ scenarioQueue, answers, score }) {
  try {
    const data = {
      scenarioIds: scenarioQueue.map((s) => s.id),
      answers: answers,
      score,
      savedAt: Date.now(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Failed to save game state:', e)
  }
}

export function loadGameState(scenariosById) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const data = JSON.parse(raw)
    const scenarioQueue = data.scenarioIds
      .map((id) => scenariosById[id])
      .filter(Boolean)

    if (scenarioQueue.length === 0) return null

    return {
      scenarioQueue,
      answers: data.answers || {},
      score: data.score || { correct: 0, total: 0 },
    }
  } catch (e) {
    console.warn('Failed to load game state:', e)
    return null
  }
}

export function clearGameState() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    console.warn('Failed to clear game state:', e)
  }
}
