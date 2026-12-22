export function Box({ title, sub, mine }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 text-center ${
        mine
          ? 'border-cyan-400/60 bg-cyan-400/10'
          : 'border-neutral-700 bg-neutral-900/60'
      }`}
    >
      <p
        className={`text-sm font-medium ${mine ? 'text-cyan-200' : 'text-neutral-200'}`}
      >
        {title}
      </p>
      {sub && <p className="mt-0.5 text-xs text-neutral-400">{sub}</p>}
    </div>
  )
}

export function Down({ label }) {
  return (
    <div className="flex flex-col items-center py-1 text-neutral-500">
      <span className="text-xs leading-none">↓</span>
      {label && (
        <span className="mt-1 text-[11px] text-neutral-500">{label}</span>
      )}
    </div>
  )
}
