function Node({ children, tone = 'base' }) {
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

function Frame({ caption, children }) {
  return (
    <figure className="mt-4 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-5">
      {children}
      <figcaption className="mt-3 text-center text-xs text-neutral-500">
        {caption}
      </figcaption>
    </figure>
  )
}

export function SiemensNetwork() {
  return (
    <Frame caption="장비에 직접 연결하면 성공, 공유기를 거치면 실패 → 같은 IP를 할당하던 다른 네트워크를 분리">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Node>노트북</Node>
        <Arrow />
        <Node>공유기</Node>
        <Arrow />
        <Node>PLC 통신 모듈</Node>
        <Arrow />
        <Node>CNC</Node>
      </div>
      <div className="mt-3 flex flex-col items-center gap-1 text-xs text-neutral-500">
        <span>↑ 공유기에 함께 연결</span>
        <Node tone="bad">✕ 다른 네트워크 · 장비와 같은 IP 중복 할당 → 분리</Node>
      </div>
    </Frame>
  )
}

export function HeidenhainAttempts() {
  const steps = [
    { label: 'SDK 샘플 코드 이식', result: '컴파일 오류 800줄+', tone: 'bad' },
    {
      label: 'SDK 샘플 직접 빌드',
      result: '파일 5줄에서 멈춤, 업로드 불가',
      tone: 'bad',
    },
    {
      label: '패킷 캡처 후 직접 구현',
      result: '내려받기·올리기 성공',
      tone: 'good',
    },
  ]
  return (
    <Frame caption="정상 동작하는 샘플 실행 파일의 패킷을 기준으로, 라이브러리 없이 통신을 다시 구현">
      <ol className="grid gap-2 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li
            key={s.label}
            className={`rounded-lg border p-3 text-center ${
              s.tone === 'good'
                ? 'border-cyan-400/60 bg-cyan-400/10'
                : 'border-neutral-800 bg-neutral-900/40'
            }`}
          >
            <p className="text-[11px] text-neutral-500">시도 {i + 1}</p>
            <p
              className={`mt-1 text-sm font-medium ${s.tone === 'good' ? 'text-cyan-200' : 'text-neutral-200'}`}
            >
              {s.label}
            </p>
            <p
              className={`mt-1 text-xs ${s.tone === 'good' ? 'text-cyan-300' : 'text-rose-300'}`}
            >
              {s.tone === 'good' ? '✓ ' : '✕ '}
              {s.result}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <Node tone="good">로그인</Node>
        <Arrow />
        <Node tone="good">파일 요청</Node>
        <Arrow />
        <Node tone="good">분할 전송</Node>
        <Arrow />
        <Node tone="good">완료 확인</Node>
      </div>
    </Frame>
  )
}
