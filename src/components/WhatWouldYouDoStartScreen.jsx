import { useState } from 'react'

export default function WhatWouldYouDoStartScreen({ onStart, totalScenarios, onBack }) {
  const [rounds, setRounds] = useState(Math.min(2, totalScenarios))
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
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            What Would You Do?
          </h1>
          <p className="text-slate-400 text-lg">
            Explore ethical AI scenarios and discuss with your group
          </p>
        </div>

        <p className="text-slate-300 leading-relaxed">
          You'll be presented with real-world scenarios where AI is making important decisions.
          Discuss the key considerations, Scout Law connections, and explore the discussion questions together.
        </p>

        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
          <label className="block text-sm font-medium text-slate-400 mb-3">
            Number of scenarios
          </label>
          <div className="flex gap-2 justify-center flex-wrap">
            {[1, 2, 3, 4, 5].filter((n) => n <= totalScenarios).map((n) => (
              <button
                key={n}
                onClick={() => setRounds(n)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  rounds === n
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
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

        <button
          onClick={() => onStart(rounds)}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold text-lg hover:from-cyan-600 hover:to-emerald-600 transition-all shadow-lg shadow-cyan-500/20"
        >
          Start
        </button>
      </div>
    </div>
  )
}
