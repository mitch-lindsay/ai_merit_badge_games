export default function GameScreen({ scenario, onGuess, score, total, onBack }) {
  return (
    <div className="min-h-screen flex flex-col p-6 font-display">
      <header className="flex justify-between items-center mb-8">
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
            {score.total + 1} / {total}
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400 font-medium">{score.correct} correct</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
        <div className="bg-slate-800/40 rounded-2xl border border-slate-700/50 p-8 md:p-10 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {scenario.title}
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">{scenario.description}</p>
        </div>

        <p className="text-slate-400 text-center mb-6">Does this use AI?</p>

        <div className="flex gap-4 sm:gap-6">
          <button
            onClick={() => onGuess('ai')}
            className="flex-1 py-4 px-6 rounded-xl border-2 border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-semibold text-lg hover:bg-emerald-500/20 hover:border-emerald-400/70 transition-all"
          >
            AI
          </button>
          <button
            onClick={() => onGuess('not-ai')}
            className="flex-1 py-4 px-6 rounded-xl border-2 border-amber-500/50 bg-amber-500/10 text-amber-400 font-semibold text-lg hover:bg-amber-500/20 hover:border-amber-400/70 transition-all"
          >
            Not AI
          </button>
        </div>
      </main>
    </div>
  )
}
