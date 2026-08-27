const STATS = [
  { value: '92%', label: 'Queries resolved instantly' },
  { value: '<2s', label: 'Average response time' },
  { value: '24/7', label: 'Always-on availability' },
  { value: '-46%', label: 'Fewer support tickets' },
]

export default function StatsBar() {
  return (
    <section className="bg-[#c8ff3d] py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 md:grid-cols-4 md:px-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="text-4xl font-extrabold tracking-tight text-black md:text-5xl">{s.value}</p>
            <p className="mt-1 text-xs font-medium text-black/60 md:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
