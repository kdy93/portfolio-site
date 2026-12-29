import { Fragment } from 'react'

function Step({ children, tone = 'base' }) {
  const tones = {
    base: 'border-neutral-700 bg-neutral-900/60 text-neutral-200',
    bad: 'border-rose-400/40 bg-rose-400/5 text-rose-200',
    good: 'border-cyan-400/60 bg-cyan-400/10 text-cyan-200',
  }
  return (
    <span
      className={`rounded-md border px-2.5 py-1.5 text-center text-xs sm:text-sm ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

const Arrow = () => <span className="text-neutral-500">→</span>

function Row({ label, command, children }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="w-full sm:w-28">
        <p className="text-xs font-semibold text-neutral-200">{label}</p>
        <p className="font-mono text-[11px] text-neutral-500">{command}</p>
      </div>
      {children}
    </div>
  )
}

const stages = [
  {
    title: '1. 데이터 수집',
    command: 'lerobot-record',
    text: '사람이 조종한 시연 180회 저장 (영상, 관절값, 지시 문장)',
    badge: '원본 영상 그대로',
  },
  {
    title: '2. 학습',
    command: 'lerobot-train',
    text: '저장한 탑뷰 영상에 박스를 그린 뒤 SmolVLA 학습',
    badge: 'YOLO 박스 적용',
    boxed: true,
  },
  {
    title: '3. 추론',
    command: 'lerobot-record',
    text: '실시간 탑뷰 영상에 박스를 그려 모델에 입력',
    badge: 'YOLO 박스 적용',
    boxed: true,
  },
]

export function YoloScope() {
  return (
    <figure className="mt-4 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5">
      <p className="text-sm font-semibold text-neutral-100">YOLO 박스를 적용한 범위</p>
      <div className="mt-4 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {stages.map((stage, i) => (
          <Fragment key={stage.title}>
            {i > 0 && (
              <span className="rotate-90 text-center text-neutral-500 sm:rotate-0">→</span>
            )}
            <div
              className={`flex flex-1 flex-col self-stretch rounded-lg border p-3 ${
                stage.boxed ? 'border-cyan-400/60 bg-cyan-400/10' : 'border-neutral-700'
              }`}
            >
              <p className="text-sm font-semibold text-neutral-100">{stage.title}</p>
              <p className="font-mono text-[11px] text-neutral-500">{stage.command}</p>
              <p className="mt-2 mb-3 text-xs leading-relaxed break-keep text-neutral-300">
                {stage.text}
              </p>
              <p
                className={`mt-auto text-xs font-medium ${
                  stage.boxed ? 'text-cyan-200' : 'text-neutral-500'
                }`}
              >
                {stage.badge}
              </p>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-xs leading-relaxed break-keep text-neutral-500">
        박스는 탑뷰 영상에만 그리고, 집을 상품과 적재함은 굵게 표시합니다. 손목 영상,
        관절값, 지시 문장은 그대로 입력합니다.
      </figcaption>
    </figure>
  )
}

const cameraMethods = [
  { name: 'read()', before: '박스 그림', ok: true },
  { name: 'async_read()', before: '박스 그림', ok: true },
  { name: 'read_latest()', before: '빠뜨림', ok: false, note: '추론 때 호출' },
]

export function AnnotationPath() {
  return (
    <figure className="mt-4 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5">
      <p className="text-sm font-semibold text-neutral-100">
        모델에 입력된 탑뷰 영상
      </p>
      <div className="mt-4 space-y-4">
        <Row label="학습" command="lerobot-train">
          <Step>저장한 영상</Step>
          <Arrow />
          <Step tone="good">YOLO 박스 그리기</Step>
          <Arrow />
          <Step>SmolVLA 학습</Step>
        </Row>
        <Row label="추론 (수정 전)" command="lerobot-record">
          <Step>실시간 카메라 영상</Step>
          <Arrow />
          <Step tone="bad">박스 없음</Step>
          <Arrow />
          <Step>잘못된 위치를 집음</Step>
        </Row>
        <Row label="추론 (수정 후)" command="lerobot-record">
          <Step>실시간 카메라 영상</Step>
          <Arrow />
          <Step tone="good">YOLO 박스 그리기</Step>
          <Arrow />
          <Step>학습 때와 같은 형태로 입력</Step>
        </Row>
      </div>
      <div className="mt-5 border-t border-neutral-800 pt-4">
        <p className="text-sm font-semibold text-neutral-100">
          박스가 빠진 원인: 카메라 클래스의 메서드 3개 중 1개 누락
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {cameraMethods.map((m) => (
            <div
              key={m.name}
              className={`rounded-md border px-3 py-2 text-center ${
                m.ok ? 'border-neutral-700' : 'border-rose-400/40 bg-rose-400/5'
              }`}
            >
              <p className="font-mono text-xs text-neutral-200 sm:text-sm">{m.name}</p>
              <p className={`mt-1 text-xs ${m.ok ? 'text-neutral-400' : 'text-rose-200'}`}>
                {m.before}
                {m.note && ` · ${m.note}`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}

function ModelRow({ left, right, tone }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
      <Step>{left}</Step>
      <Arrow />
      <Step tone={tone}>{right}</Step>
    </div>
  )
}

export function ModelCompare() {
  return (
    <figure className="mt-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="text-sm font-semibold text-neutral-100">
            ACT: 조합마다 다른 모델
          </p>
          <div className="mt-4 space-y-2">
            <ModelRow left="케이크 → 카트 1" right="ACT 모델 1" />
            <ModelRow left="케이크 → 카트 2" right="ACT 모델 2" />
            <p className="text-center text-xs leading-none text-neutral-500">⋮</p>
            <ModelRow left="우유 → 카트 2" right="ACT 모델 12" />
          </div>
          <p className="mt-4 text-center text-xs text-neutral-400">
            모델 12개를 학습하고, 주문마다 교체
          </p>
        </div>
        <div className="rounded-xl border border-cyan-400/40 bg-neutral-950/60 p-4">
          <p className="text-sm font-semibold text-neutral-100">
            SmolVLA: 모델 하나, 문장만 변경
          </p>
          <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-center gap-2">
            <div className="grid gap-2">
              <Step>“케이크를 카트 1에”</Step>
              <Step>“케이크를 카트 2에”</Step>
              <p className="text-center text-xs leading-none text-neutral-500">⋮</p>
              <Step>“우유를 카트 2에”</Step>
            </div>
            <Arrow />
            <div className="flex h-full items-center rounded-md border border-cyan-400/60 bg-cyan-400/10 px-4 text-center text-sm font-medium text-cyan-200">
              SmolVLA
              <br />
              모델 1개
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-neutral-400">
            모델 교체 없이 지시 문장만 바꿔 실행
          </p>
        </div>
      </div>
    </figure>
  )
}
