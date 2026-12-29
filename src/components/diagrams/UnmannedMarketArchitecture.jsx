const MINE = { fill: 'rgba(34,211,238,0.10)', stroke: 'rgba(34,211,238,0.6)' }
const OTHER = { fill: 'rgba(23,23,23,0.9)', stroke: '#404040' }

const LINK = {
  http: { color: '#4ade80', label: 'HTTP' },
  ros: { color: '#60a5fa', label: 'ROS2 통신' },
  call: { color: '#d4d4d4', label: '함수 호출 · DB 접근' },
  usb: { color: '#fbbf24', label: 'USB (카메라 · 모터)' },
}

function Node({ x, y, w, title, sub, mine }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="58" rx="8" {...(mine ? MINE : OTHER)} />
      <text
        x={x + w / 2}
        y={y + 25}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill={mine ? '#a5f3fc' : '#e5e5e5'}
      >
        {title}
      </text>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" fontSize="11.5" fill="#a3a3a3">
        {sub}
      </text>
    </g>
  )
}

function Edge({ d, type, both }) {
  const marker = `url(#um-arrow-${type})`
  return (
    <path
      d={d}
      fill="none"
      stroke={LINK[type].color}
      strokeWidth="1.5"
      markerEnd={marker}
      markerStart={both ? marker : undefined}
    />
  )
}

function Label({ x, y, title, sub }) {
  return (
    <text x={x} y={y} fontSize="11.5" fill={LINK.http.color}>
      {title}
      <tspan x={x} dy="15" fill="#a3a3a3">
        {sub}
      </tspan>
    </text>
  )
}

function Area({ x, y, w, h, title, titleY }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="rgba(38,38,38,0.25)" stroke="#333" />
      <text x={x + 15} y={titleY} fontSize="13" fontWeight="600" fill="#d4d4d4">
        {title}
      </text>
    </>
  )
}

export default function UnmannedMarketArchitecture() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 720 642"
          className="w-full min-w-[640px]"
          role="img"
          aria-label="무인마켓 소프트웨어 구조와 통신 흐름"
        >
          <defs>
            {Object.entries(LINK).map(([type, { color }]) => (
              <marker
                key={type}
                id={`um-arrow-${type}`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L8 4 L0 8 z" fill={color} />
              </marker>
            ))}
          </defs>

          <Area x={1} y={96} w={718} h={118} title="관제 PC" titleY={120} />
          <Area x={1} y={300} w={270} h={341} title="카트 로봇 2대 (Pinky Pro)" titleY={626} />
          <Area x={289} y={300} w={430} h={341} title="로봇팔 PC (Ubuntu)" titleY={626} />

          <Node x={20} y={10} w={150} title="웹 브라우저" sub="고객 · 관리자" />
          <Node x={20} y={138} w={150} title="쇼핑몰 웹" sub="Next.js" />
          <Node x={210} y={138} w={150} title="웹 API 서버" sub="NestJS" />
          <Node x={400} y={138} w={160} title="관제 서버" sub="Flask · 작업 순서 관리" />
          <Node x={600} y={138} w={104} title="DB" sub="SQLite" />
          <Edge type="http" d="M130 68 V136" />
          <Edge type="http" d="M170 167 H208" />
          <Edge type="http" d="M360 167 H398" />
          <Edge type="call" d="M560 167 H598" both />

          <Edge type="http" d="M430 196 V230 H136 V314" both />
          <Label x={146} y={268} title="HTTP" sub="주행 · 도킹 지시, 상태 보고" />
          <Edge type="http" d="M465 196 V248 H400 V314" />
          <Label x={410} y={268} title="HTTP  POST /pick" sub="상품, 수량, 카트" />
          <Edge type="http" d="M520 196 V248 H610 V314" />
          <Label x={620} y={268} title="HTTP" sub="POST /pack" />

          <Node x={18} y={316} w={236} title="카트 서버" sub="Flask · 마커 도킹 제어" />
          <Node x={18} y={424} w={72} title="Nav2" sub="경로 주행" />
          <Node x={100} y={424} w={72} title="LCD" sub="상태 표시" />
          <Node x={182} y={424} w={72} title="카메라" sub="마커 촬영" />
          <Node x={18} y={532} w={112} title="pinky_bringup" sub="모터 구동" />
          <Node x={142} y={532} w={112} title="LiDAR 노드" sub="주변 거리 측정" />
          <Edge type="ros" d="M54 374 V422" both />
          <Edge type="ros" d="M136 374 V422" />
          <Edge type="call" d="M218 424 V376" />
          <Edge type="ros" d="M40 482 V530" />
          <Edge type="ros" d="M198 532 V507 H70 V484" />

          <Node mine x={306} y={316} w={190} title="픽업 서버" sub="수량만큼 반복 · 성공 판정" />
          <Node mine x={514} y={316} w={190} title="포장 서버" sub="빈 적재함 판정 · 재시도" />
          <Node mine x={306} y={424} w={190} title="YOLO 박스 + SmolVLA" sub="영상 · 문장 → 관절 명령" />
          <Node x={514} y={424} w={190} title="ACT 모델" sub="영상 → 관절 명령" />
          <Node x={306} y={532} w={90} title="카메라" sub="탑뷰 · 손목" />
          <Node x={406} y={532} w={90} title="픽업 팔" sub="OMX-AI" />
          <Node x={514} y={532} w={90} title="카메라" sub="탑뷰 · 손목" />
          <Node x={614} y={532} w={90} title="포장 팔" sub="OMX-AI" />
          <Edge type="call" d="M401 374 V422" both />
          <Edge type="call" d="M609 374 V422" both />
          <Edge type="usb" d="M351 532 V484" />
          <Edge type="usb" d="M451 482 V530" />
          <Edge type="usb" d="M559 532 V484" />
          <Edge type="usb" d="M659 482 V530" />
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-400">
        {Object.entries(LINK).map(([type, { color, label }]) => (
          <span key={type} className="flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-5"
              style={{ backgroundColor: color }}
            />
            {label}
          </span>
        ))}
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
          제가 구현한 부분
        </span>
      </div>
    </div>
  )
}
