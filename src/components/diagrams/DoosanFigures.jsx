function Step({ children, tone = 'base' }) {
  const tones = {
    base: 'border-neutral-700 bg-neutral-900/60 text-neutral-200',
    bad: 'border-rose-400/40 bg-rose-400/5 text-rose-200',
    good: 'border-cyan-400/60 bg-cyan-400/10 text-cyan-200',
  }
  return (
    <span
      className={`rounded-md border px-2.5 py-1.5 text-center text-xs ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

const Arrow = () => <span className="text-neutral-500">→</span>

export function ErrorLoop() {
  return (
    <figure className="mt-4 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5">
      <p className="text-xs font-medium text-rose-300">수정 전</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Step>타이머 주기</Step>
        <Arrow />
        <Step>현재 단계 확인</Step>
        <Arrow />
        <Step>단계 로직에서 예외</Step>
        <Arrow />
        <Step tone="bad">메시지 박스</Step>
        <span className="text-xs text-rose-300">
          ↺ 단계가 그대로라 다음 주기에 반복
        </span>
      </div>
      <p className="mt-5 text-xs font-medium text-cyan-300">수정 후</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Step>단계 로직에서 예외</Step>
        <Arrow />
        <Step tone="good">단계 = 에러</Step>
        <Arrow />
        <Step tone="good">타이머 정지</Step>
        <Arrow />
        <Step tone="good">에러 상태로 대기</Step>
      </div>
      <figcaption className="mt-4 text-center text-xs text-neutral-500">
        에러를 별도 단계로 분리해, 같은 예외가 주기마다 반복되지 않게 함
      </figcaption>
    </figure>
  )
}
