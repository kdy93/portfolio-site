// 로봇팔을 단 카트 (목표 모습). x만큼 옮겨 그리고, flip이면 팔이 왼쪽을 향한다
function ArmCart({ x, flip }) {
  return (
    <g transform={`translate(${x} 0) ${flip ? 'translate(90 0) scale(-1 1)' : ''}`}>
      <rect x="6" y="92" width="78" height="20" rx="5" fill="#262626" stroke="#a3a3a3" />
      <circle cx="22" cy="116" r="7" fill="#171717" stroke="#a3a3a3" strokeWidth="2" />
      <circle cx="68" cy="116" r="7" fill="#171717" stroke="#a3a3a3" strokeWidth="2" />
      <path d="M8 72 V90 H46 V72" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      <rect x="15" y="78" width="10" height="10" rx="2" fill="#f472b6" />
      <rect x="29" y="78" width="10" height="10" rx="2" fill="#a3e635" />
      <path
        d="M66 92 V62 L82 38 L108 48"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M108 48 l9 -4 M108 48 l7 7" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function Scene({ label, children }) {
  return (
    <div>
      <svg viewBox="0 0 220 132" className="w-full" role="img" aria-label={label}>
        <line x1="0" y1="124" x2="220" y2="124" stroke="#404040" />
        {children}
      </svg>
      <p className="mt-2 text-center text-xs text-neutral-300">{label}</p>
    </div>
  )
}

function Tag({ className, children }) {
  return (
    <span
      className={`absolute rounded bg-neutral-950/85 px-1.5 py-0.5 text-[10px] font-medium text-white sm:text-[11px] ${className}`}
    >
      {children}
    </span>
  )
}

export default function UnmannedMarketEnvironment() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-6">
      <p className="text-sm font-semibold text-neutral-100">
        목표: 로봇팔을 단 카트 한 대가 픽업, 운반, 포장을 모두 수행
      </p>
      <div className="mx-auto mt-4 grid max-w-lg grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        <Scene label="매대: 상품을 집어 카트에 담기">
          <g fill="none" stroke="#a3a3a3" strokeWidth="2">
            <path d="M166 12 V124 M212 12 V124 M166 14 H212 M166 52 H212 M166 90 H212" />
          </g>
          <rect x="172" y="40" width="10" height="10" rx="2" fill="#f472b6" />
          <rect x="186" y="40" width="10" height="10" rx="2" fill="#f472b6" />
          <rect x="172" y="78" width="10" height="10" rx="2" fill="#a3e635" />
          <rect x="186" y="78" width="10" height="10" rx="2" fill="#a3e635" />
          <ArmCart x={36} />
        </Scene>
        <div className="pb-6 text-center text-neutral-400">
          <p className="text-[11px]">주행</p>
          <p>→</p>
        </div>
        <Scene label="계산대: 상품을 바구니에 포장">
          <rect x="150" y="84" width="62" height="40" rx="3" fill="#262626" stroke="#a3a3a3" />
          <path d="M160 62 L165 83 H199 L204 62 Z" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
          <rect x="172" y="71" width="10" height="10" rx="2" fill="#f472b6" />
          <ArmCart x={30} />
        </Scene>
      </div>

      <p className="my-5 text-center text-xs leading-relaxed text-neutral-400">
        ↓ 주행 로봇 위에 로봇팔을 올릴 수 없어, 주행과 로봇팔 환경을 나눠 구현
      </p>

      <p className="text-sm font-semibold text-neutral-100">
        구현: 작업 환경을 분리하고, 카트가 도착하면 로봇팔이 작업
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <figure>
          <div className="relative">
            <img
              src="/images/projects/unmanned-market/env-drive.jpg"
              alt="바닥에 설치한 마켓 모형을 주행하는 카트 로봇 2대"
              className="w-full rounded-lg border border-neutral-800"
            />
            <Tag className="top-[62%] left-[24%]">카트 로봇</Tag>
            <Tag className="top-[45%] left-[56%]">카트 로봇</Tag>
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-neutral-400">
            <b className="text-neutral-200">주행 환경</b> · Pinky Pro 2대가 매대와
            계산대로 이동
          </figcaption>
        </figure>
        <figure>
          <div className="relative">
            <img
              src="/images/projects/unmanned-market/env-arm.jpg"
              alt="진열대, 픽업 박스, 포장 바구니와 로봇팔 2대가 있는 작업대"
              className="w-full rounded-lg border border-neutral-800"
            />
            <Tag className="top-[2%] left-[14%]">진열대</Tag>
            <Tag className="top-[2%] left-[47%]">픽업 박스 = 카트</Tag>
            <Tag className="top-[53%] left-[76%]">포장 바구니</Tag>
            <Tag className="top-[88%] left-[14%]">픽업 로봇팔</Tag>
            <Tag className="top-[88%] left-[60%]">포장 로봇팔</Tag>
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-neutral-400">
            <b className="text-neutral-200">로봇팔 환경</b> · 매대에 도착하면 픽업,
            계산대에 도착하면 포장
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
