import { useState } from 'react'

export default function ResultScreen({ scenario, lastGuess, score, total, onNext, nextButtonLabel, onBack }) {
  const [showDiscussion, setShowDiscussion] = useState(true)
  const isCorrect = lastGuess?.isCorrect ?? false

  return (
    <div className="min-h-screen flex flex-col p-6 font-display">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="text-slate-400 hover:text-slate-300 text-sm"
            >
              ←
            </button>
          )}
          <h1 className="text-xl font-semibold text-slate-300">AI or Not?</h1>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="font-mono text-sm">
            {score.total} / {total}
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400 font-medium">{score.correct} correct</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full space-y-6">
        <div
          className={`rounded-2xl p-6 border-2 ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/50'
              : 'bg-red-500/10 border-red-500/50'
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-2xl ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}
            >
              {isCorrect ? '✓' : '✗'}
            </span>
            <span
              className={`font-semibold text-lg ${
                isCorrect ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {isCorrect ? 'Correct!' : 'Not quite'}
            </span>
          </div>
          <p className="text-slate-300">
            You said <strong>{lastGuess?.guess === 'ai' ? 'AI' : 'Not AI'}</strong>. The
            answer is{' '}
            <strong className={scenario.answer === 'ai' ? 'text-emerald-400' : 'text-amber-400'}>
              {scenario.answer === 'ai' ? 'AI' : 'Not AI'}
            </strong>
            .
          </p>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700/50 p-6">
          <h3 className="font-semibold text-slate-200 mb-2">Explanation</h3>
          <p className="text-slate-400 leading-relaxed">{scenario.explanation}</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setShowDiscussion(!showDiscussion)}
            className="w-full py-3 px-4 rounded-lg bg-slate-700/50 border border-slate-600/50 text-slate-300 font-medium hover:bg-slate-700/70 transition-colors text-left flex justify-between items-center"
          >
            <span>Discussion & follow-up questions</span>
            <span className="text-slate-500">{showDiscussion ? '▲' : '▼'}</span>
          </button>

          {showDiscussion && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700/50 p-6 space-y-4">
              <div>
                <h4 className="font-medium text-slate-300 mb-1">Discuss</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{scenario.discuss}</p>
              </div>
              {scenario.scoutConnection && (
                <div>
                  <h4 className="font-medium text-slate-300 mb-1">Scout connection</h4>
                  <p className="text-slate-400 text-sm">{scenario.scoutConnection}</p>
                </div>
              )}
              <div>
                <h4 className="font-medium text-slate-300 mb-2">Follow-up questions</h4>
                <ul className="list-decimal list-inside space-y-1 text-slate-400 text-sm">
                  {scenario.followUpQuestions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onNext}
          className="w-full py-4 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-colors"
        >
          {nextButtonLabel ?? (score.total >= total ? 'See Results' : 'Next Scenario')}
        </button>
      </main>
    </div>
  )
}
