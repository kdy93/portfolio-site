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
        <Node tone="bad">
          ✕ 다른 네트워크 · 장비와 같은 IP 중복 할당 → 분리
        </Node>
      </div>
    </Frame>
  )
}

// QRCodeDlg.cpp에 넣은 실제 바이트 (캡처한 패킷을 해석한 값)
const packets = [
  {
    step: '로그인',
    len: '00 00 00 08',
    cmd: '41 5F 4C 47',
    ascii: 'A_LG',
    data: 'INSPECT',
  },
  {
    step: '파일 접근 로그인',
    len: '00 00 00 05',
    cmd: '41 5F 4C 47',
    ascii: 'A_LG',
    data: 'FILE',
  },
  {
    step: '파일 요청',
    len: '00 00 00 12',
    cmd: '52 5F 46 4C',
    ascii: 'R_FL',
    data: 'TNC:\\table\\tool.t',
  },
  {
    step: '업로드 시작',
    len: '00 00 00 12',
    cmd: '43 5F 46 4C',
    ascii: 'C_FL',
    data: 'TNC:\\table\\tool.t',
  },
  {
    step: '분할 전송',
    len: '00 00 0A 97',
    cmd: '53 5F 46 4C',
    ascii: 'S_FL',
    data: '공구 파일 조각 (2,711바이트)',
  },
  {
    step: '완료 확인',
    len: '00 00 00 00',
    cmd: '54 5F 4F 4B',
    ascii: 'T_OK',
    data: '정상 응답',
  },
]

function PacketTable() {
  return (
    <div className="mt-5">
      <p className="mb-2 text-center text-xs text-neutral-400">
        캡처한 패킷을 해석해 코드에 넣은 실제 바이트
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-separate border-spacing-y-1 text-left text-xs">
          <thead className="text-neutral-500">
            <tr>
              <th className="px-2 font-normal">단계</th>
              <th className="px-2 font-normal">데이터 길이 (4바이트)</th>
              <th className="px-2 font-normal">명령어 (4바이트)</th>
              <th className="px-2 font-normal">데이터</th>
            </tr>
          </thead>
          <tbody>
            {packets.map((p) => (
              <tr key={p.step} className="bg-neutral-900/60">
                <td className="rounded-l-md px-2 py-1.5 text-neutral-300">
                  {p.step}
                </td>
                <td className="px-2 py-1.5 font-mono text-neutral-400">
                  {p.len}
                </td>
                <td className="px-2 py-1.5 font-mono text-cyan-200">
                  {p.cmd} <span className="text-cyan-400">"{p.ascii}"</span>
                </td>
                <td className="rounded-r-md px-2 py-1.5 font-mono text-neutral-300">
                  {p.data}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function HeidenhainAttempts() {
  const steps = [
    {
      label: '샘플 코드를 내 프로그램에 이식',
      result: '컴파일 오류 800줄+',
      tone: 'bad',
    },
    {
      label: '샘플 프로젝트를 통째로 빌드',
      result: '파일 내려받기 5줄에서 멈춤, 파일 업로드도 불가',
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
      <PacketTable />
    </Frame>
  )
}
