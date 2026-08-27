export default function Marquee({
  text,
  className = '',
  reverse = false,
}: {
  text: string
  className?: string
  reverse?: boolean
}) {
  const items = new Array(6).fill(text)
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className={`flex w-max items-center gap-8 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
            {t}
            <span className="text-[#c8ff3d]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
