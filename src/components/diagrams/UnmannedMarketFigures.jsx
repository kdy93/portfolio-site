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

function Row({ label, children }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-full text-xs text-neutral-500 sm:w-20">{label}</span>
      {children}
    </div>
  )
}

export function AnnotationPath() {
  return (
    <figure className="mt-4 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5">
      <div className="space-y-4">
        <Row label="학습">
          <Step>시연 영상</Step>
          <Arrow />
          <Step tone="good">박스 그리기</Step>
          <Arrow />
          <Step>SmolVLA 학습</Step>
        </Row>
        <Row label="추론 (수정 전)">
          <Step>read_latest()</Step>
          <Arrow />
          <Step tone="bad">박스 없는 원본 영상</Step>
          <Arrow />
          <Step>SmolVLA 추론</Step>
        </Row>
        <Row label="추론 (수정 후)">
          <Step>read_latest()</Step>
          <Arrow />
          <Step tone="good">박스 그리기</Step>
          <Arrow />
          <Step>SmolVLA 추론</Step>
        </Row>
      </div>
      <figcaption className="mt-4 text-center text-xs text-neutral-500">
        학습과 추론이 같은 박스 그리기 코드를 거치도록 통일
      </figcaption>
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
