export default function GameSelectScreen({ onSelectGame }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 font-display">
      <div className="max-w-2xl w-full text-center space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 bg-[length:105%_115%] bg-[origin:padding-box] bg-clip-text text-transparent inline-block px-[0.08em] pb-[0.25em]">
              AI Merit Badge Games
            </span>
          </h1>
          <p className="text-slate-400 text-lg">
            Choose a game to play
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => onSelectGame('ai-or-not')}
            className="group p-6 rounded-2xl border-2 border-slate-700/50 bg-slate-800/40 hover:border-emerald-500/50 hover:bg-emerald-500/5 text-left transition-all"
          >
            <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
              AI or Not?
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Determine whether each scenario uses AI (learns and adapts) or simple automation.
            </p>
          </button>

          <button
            onClick={() => onSelectGame('what-would-you-do')}
            className="group p-6 rounded-2xl border-2 border-slate-700/50 bg-slate-800/40 hover:border-cyan-500/50 hover:bg-cyan-500/5 text-left transition-all"
          >
            <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              What Would You Do?
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Explore ethical AI scenarios and discuss key considerations with your group.
            </p>
          </button>
        </div>
      </div>
    </div>
  )
}
