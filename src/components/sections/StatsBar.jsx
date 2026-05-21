import { STATS } from '/src/data/content.js';

export default function StatsBar() {
  return (
    <section className="stats-bar-section bg-zinc-900 flex items-start
      justify-around gap-10.5 p-3.5 overflow-x-scroll scrollbar-none
      border-y border-zinc-800 lg:justify-center lg:gap-30">
      {STATS.map(stat =>
        <div key={stat.id} className={`stat-${stat.id} flex flex-col
          items-center gap-1.5`}>
          <h1 className="text-amber-400 text-2xl font-serif
            font-black md:text-4xl pointer-events-none">{stat.value}</h1>
          <h2 className="text-zinc-500 italic text-center text-xs
            tracking-wider md:text-sm pointer-events-none">{stat.label}</h2>
        </div>
      )}
    </section>
  )
}
