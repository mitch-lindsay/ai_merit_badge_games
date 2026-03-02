import { useState } from 'react'

export default function FinalScore({ scenarioQueue, answers, score, total, onSelectQuestion, onPlayAgain, onBack }) {
  const [showAnswers, setShowAnswers] = useState(false)
  const percentage = total > 0 ? Math.round((score.correct / total) * 100) : 0

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 font-display relative">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute top-6 left-6 text-slate-400 hover:text-slate-300 text-sm"
        >
          ← Back to games
        </button>
      )}
      <div className="max-w-md w-full text-center space-y-8">
        <h1 className="text-3xl font-bold text-white">Game Complete!</h1>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8">
          <div className="text-6xl font-bold text-emerald-400 mb-2">{percentage}%</div>
          <p className="text-slate-400">
            You got <span className="text-white font-semibold">{score.correct}</span> out of{' '}
            <span className="text-white font-semibold">{total}</span> correct
          </p>
        </div>

        <p className="text-slate-400 text-sm">
          {percentage >= 80
            ? "Excellent! You have a sharp eye for distinguishing AI from automation."
            : percentage >= 60
              ? "Good job! Keep exploring the difference between learning systems and fixed rules."
              : "Keep practicing! The key is looking for learning and adaptation."}
        </p>

        {scenarioQueue?.length > 0 && (
          <div className="space-y-3">
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="w-full py-3 px-4 rounded-lg bg-slate-700/50 border border-slate-600/50 text-slate-300 font-medium hover:bg-slate-700/70 transition-colors text-left flex justify-between items-center"
            >
              <span>{showAnswers ? 'Hide' : 'View'} questions and answers</span>
              <span className="text-slate-500">{showAnswers ? '▲' : '▼'}</span>
            </button>

            {showAnswers && (
              <div className="bg-slate-800/40 rounded-xl border border-slate-700/50 p-4 space-y-2 max-h-64 overflow-y-auto text-left">
                {scenarioQueue.map((scenario, i) => {
                  const answer = answers?.[scenario.id]
                  const isClickable = answer && onSelectQuestion
                  return (
                    <div
                      key={scenario.id}
                      className={`py-2 border-b border-slate-700/50 last:border-0 ${
                        isClickable ? 'cursor-pointer hover:bg-slate-700/30 rounded-lg -mx-1 px-1' : ''
                      }`}
                      onClick={isClickable ? () => onSelectQuestion(i) : undefined}
                      role={isClickable ? 'button' : undefined}
                    >
                      <div className="flex items-start gap-2">
                        <span className="flex-shrink-0 text-slate-500 text-sm">
                          {i + 1}.
                        </span>
                        <div className="min-w-0">
                          <p className="text-slate-200 font-medium">{scenario.title}</p>
                          {answer && (
                            <p className="text-slate-400 text-sm mt-0.5">
                              You said{' '}
                              <span className={answer.isCorrect ? 'text-emerald-400' : 'text-red-400'}>
                                {answer.guess === 'ai' ? 'AI' : 'Not AI'}
                              </span>
                              {' — '}
                              Answer:{' '}
                              <span className="text-slate-300">
                                {scenario.answer === 'ai' ? 'AI' : 'Not AI'}
                              </span>
                              {answer.isCorrect ? (
                                <span className="text-emerald-400 ml-1">✓</span>
                              ) : (
                                <span className="text-red-400 ml-1">✗</span>
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        <button
          onClick={onPlayAgain}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold text-lg hover:from-emerald-600 hover:to-cyan-600 transition-all"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}
