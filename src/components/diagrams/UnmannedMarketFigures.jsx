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
