import { useState } from 'react'

export default function StartScreen({ onStart, onResume, hasSavedGame, totalScenarios, onBack }) {
  const [rounds, setRounds] = useState(10)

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
      <div className="max-w-lg w-full text-center space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 bg-clip-text text-transparent">
            AI or Not?
          </h1>
          <p className="text-slate-400 text-lg">
            Can you tell the difference between AI and simple automation?
          </p>
        </div>

        <p className="text-slate-300 leading-relaxed">
          You'll be presented with technology scenarios. Your job is to determine whether
          each one uses <span className="text-emerald-400 font-medium">AI</span> (learns
          and adapts) or <span className="text-amber-400 font-medium">Not AI</span>{' '}
          (fixed rules and automation).
        </p>

        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
          <label className="block text-sm font-medium text-slate-400 mb-3">
            Number of scenarios
          </label>
          <div className="flex gap-2 justify-center flex-wrap">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => setRounds(n)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  rounds === n
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                    : 'bg-slate-700/50 text-slate-400 border border-slate-600/50 hover:border-slate-500'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {totalScenarios} scenarios available
          </p>
        </div>

        <div className="space-y-3">
          {hasSavedGame && onResume && (
            <button
              onClick={onResume}
              className="w-full py-4 px-6 rounded-xl bg-slate-700/50 border border-slate-600/50 text-slate-300 font-semibold text-lg hover:bg-slate-700/70 transition-all"
            >
              Resume saved game
            </button>
          )}
          <button
            onClick={() => onStart(rounds)}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold text-lg hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
          >
            {hasSavedGame ? 'Start new game' : 'Start Game'}
          </button>
        </div>
      </div>
    </div>
  )
}
