import { Box, Down } from './parts'

const devices = [
  {
    name: '협동로봇 (Doosan M1013)',
    link: 'Modbus TCP · 단위 작업 신호',
    sub: '실제 동작은 티칭 펜던트로 교시한 경로',
  },
  {
    name: '공구 측정기',
    link: 'HTTP REST · 측정 요청',
    sub: 'RFID로 공구 인식 후 형상·마모 측정',
  },
  {
    name: 'QR 프린터',
    link: '프린터 드라이버',
    sub: '측정값을 QR 라벨로 출력',
  },
]

export default function DoosanDiagram() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="mx-auto max-w-md">
        <div className="rounded-lg border border-cyan-400/60 bg-cyan-400/10 p-3">
          <p className="text-center text-sm font-medium text-cyan-200">
            Windows PC · 통합 제어 프로그램 (C# WinForms)
          </p>
          <ol className="mt-3 space-y-1 text-xs text-neutral-300">
            <li>① 단위 작업 순서 실행, 장비 완료 신호 폴링</li>
            <li>② 측정 진행 현황(측정한 공구 수)과 측정 데이터 화면 표시</li>
            <li>③ 측정값 QR 출력 (설정 창에서 사용 여부 선택)</li>
          </ol>
        </div>
        <Down label="고정 IP 유선 LAN (외부망 없음)" />
      </div>

      <div className="mt-2 grid gap-4 sm:grid-cols-3">
        {devices.map((d) => (
          <div
            key={d.name}
            className="rounded-xl border border-neutral-800 p-3"
          >
            <p className="text-center text-[11px] text-cyan-300">{d.link}</p>
            <Down />
            <Box title={d.name} sub={d.sub} />
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
        제가 구현한 부분 (프로그램 전체와 각 장비 통신)
      </p>
    </div>
  )
}
