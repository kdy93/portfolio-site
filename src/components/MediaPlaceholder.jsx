export default function MediaPlaceholder({ label = '사진을 추가하세요', className = '' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-dashed border-neutral-700 bg-neutral-900/50 text-sm text-neutral-600 ${className}`}
    >
      <span className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-5 w-5"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10" r="1.5" />
          <path d="M21 15l-5-5-9 9" />
        </svg>
        {label}
      </span>
    </div>
  )
}
