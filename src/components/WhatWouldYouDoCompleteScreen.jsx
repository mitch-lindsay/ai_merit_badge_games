export default function WhatWouldYouDoCompleteScreen({ total, onPlayAgain, onBack }) {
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
        <h1 className="text-3xl font-bold text-white">Discussion Complete!</h1>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8">
          <p className="text-slate-400">
            You explored <span className="text-white font-semibold">{total}</span> ethical AI
            scenarios. Keep discussing these topics with your troop!
          </p>
        </div>

        <button
          onClick={onPlayAgain}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold text-lg hover:from-cyan-600 hover:to-emerald-600 transition-all"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}
