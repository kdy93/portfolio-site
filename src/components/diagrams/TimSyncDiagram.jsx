function Box({ title, sub, mine }) {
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

function Down({ label }) {
  return (
    <div className="flex flex-col items-center py-1 text-neutral-500">
      <span className="text-xs leading-none">↓</span>
      {label && (
        <span className="mt-1 text-[11px] text-neutral-500">{label}</span>
      )}
    </div>
  )
}

const branches = [
  {
    name: 'FANUC',
    note: '기존 기능',
    chain: [
      { title: '쓰기 로직', sub: '제조사 통신 라이브러리 사용' },
      { link: '유선 LAN' },
      { title: 'CNC 컨트롤러' },
    ],
  },
  {
    name: 'Siemens',
    note: '직접 연동',
    mine: true,
    chain: [
      {
        title: '쓰기 로직',
        sub: '공구 데이터 주소를 찾아 DDE로 전송',
        mine: true,
      },
      { link: 'DDE (같은 PC 안)' },
      { title: '통신 중계 프로그램', sub: '제조사 제공, 백그라운드 실행' },
      { link: '유선 LAN' },
      { title: '공유기' },
      { link: '' },
      { title: 'PLC 통신 모듈 → CNC 컨트롤러' },
    ],
  },
  {
    name: 'Heidenhain',
    note: '통신 규칙 직접 구현',
    mine: true,
    chain: [
      {
        title: '쓰기 로직',
        sub: '로그인 → 파일 요청 → 분할 전송 → 완료 확인',
        mine: true,
      },
      { link: '유선 LAN (TCP/IP)' },
      { title: 'CNC 컨트롤러', sub: '공구 목록 파일 수정 후 재업로드' },
    ],
  },
]

export default function TimSyncDiagram() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="mx-auto max-w-md">
        <Box
          title="QR 리더기"
          sub="USB 연결, 스캔하면 Enter 입력 이벤트 발생"
        />
        <Down />
        <div className="rounded-lg border border-cyan-400/60 bg-cyan-400/10 p-3">
          <p className="text-center text-sm font-medium text-cyan-200">
            노트북 (Windows) · 공구 측정값 반영 프로그램
          </p>
          <p className="mt-0.5 text-center text-xs text-neutral-400">
            C++ / MFC
          </p>
          <ol className="mt-3 space-y-1 text-xs text-neutral-300">
            <li>① 드롭다운에서 컨트롤러 기종 선택 → 연결</li>
            <li>② 값을 넣을 공구 번호 선택</li>
            <li>③ QR 스캔 → Enter 이벤트 감지 → 공구 데이터 쓰기 실행</li>
          </ol>
        </div>
        <Down label="선택한 기종의 통신 경로로 분기" />
      </div>

      <div className="mt-2 grid gap-4 sm:grid-cols-3">
        {branches.map((b) => (
          <div
            key={b.name}
            className={`rounded-xl border p-3 ${
              b.mine ? 'border-cyan-400/30' : 'border-neutral-800'
            }`}
          >
            <p
              className={`text-center text-sm font-semibold ${b.mine ? 'text-cyan-300' : 'text-neutral-300'}`}
            >
              {b.name}
            </p>
            <p className="mb-3 text-center text-[11px] text-neutral-500">
              {b.note}
            </p>
            {b.chain.map((c, i) =>
              'link' in c ? (
                <Down key={i} label={c.link} />
              ) : (
                <Box key={i} title={c.title} sub={c.sub} mine={c.mine} />
              ),
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
        제가 구현한 부분
      </p>
    </div>
  )
}
