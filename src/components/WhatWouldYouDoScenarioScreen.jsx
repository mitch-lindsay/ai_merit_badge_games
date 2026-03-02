import { useState } from 'react'

export default function WhatWouldYouDoScenarioScreen({ scenario, index, total, onNext, onBack }) {
  const [showDiscussion, setShowDiscussion] = useState(true)
  const [expandedConsiderations, setExpandedConsiderations] = useState(new Set())

  const toggleConsideration = (i) => {
    setExpandedConsiderations((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div className="min-h-screen flex flex-col p-6 font-display">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="text-slate-400 hover:text-slate-300 text-sm"
            >
              ← Back to games
            </button>
          )}
          <h1 className="text-xl font-semibold text-slate-300">What Would You Do?</h1>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="font-mono text-sm">
            {index + 1} / {total}
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full space-y-6">
        <div className="bg-slate-800/40 rounded-2xl border border-slate-700/50 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {scenario.title}
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">{scenario.description}</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-slate-200">Key considerations</h3>
          <div className="space-y-2">
            {scenario.keyConsiderations.map((section, i) => (
              <div
                key={i}
                className="bg-slate-800/40 rounded-xl border border-slate-700/50 overflow-hidden"
              >
                <button
                  onClick={() => toggleConsideration(i)}
                  className="w-full py-4 px-5 flex justify-between items-center text-left hover:bg-slate-700/30 transition-colors"
                >
                  <h4 className="font-medium text-cyan-400 capitalize">
                    {section.section}
                  </h4>
                  <span className="text-slate-500 text-sm">
                    {expandedConsiderations.has(i) ? '▲' : '▼'}
                  </span>
                </button>
                {expandedConsiderations.has(i) && (
                  <div className="px-5 pb-5 pt-0">
                    <ul className="list-disc list-inside space-y-1 text-slate-400 text-sm">
                      {section.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setShowDiscussion(!showDiscussion)}
            className="w-full py-3 px-4 rounded-lg bg-slate-700/50 border border-slate-600/50 text-slate-300 font-medium hover:bg-slate-700/70 transition-colors text-left flex justify-between items-center"
          >
            <span>Scout Law & discussion questions</span>
            <span className="text-slate-500">{showDiscussion ? '▲' : '▼'}</span>
          </button>

          {showDiscussion && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700/50 p-6 space-y-4">
              <div>
                <h4 className="font-medium text-slate-300 mb-2">Scout Law connections</h4>
                <ul className="space-y-1 text-slate-400 text-sm">
                  {scenario.scoutLawConnections.map((conn, i) => (
                    <li key={i}>{conn}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-300 mb-2">Discussion questions</h4>
                <ul className="list-decimal list-inside space-y-1 text-slate-400 text-sm">
                  {scenario.discussionQuestions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onNext}
          className="w-full py-4 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-lg transition-colors"
        >
          {index + 1 >= total ? 'Finish' : 'Next Scenario'}
        </button>
      </main>
    </div>
  )
}
