import { Box, Down } from './parts'

export default function DeliveryRobotDiagram() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="mx-auto max-w-xl">
        <Box title="사용자 입력 (터미널)" sub="배달지 주소, 적재 완료, 수령 완료" />
        <Down />
        <div className="rounded-lg border border-cyan-400/60 bg-cyan-400/10 p-3">
          <p className="text-center text-sm font-medium text-cyan-200">
            배달 작업 흐름 제어 (상태 머신)
          </p>
          <p className="mt-2 text-center text-xs leading-relaxed text-neutral-300">
            요청 대기 → 배달지로 주행 → 수령 대기 → 후진·복귀
          </p>
        </div>
        <div className="mt-1 grid gap-4 sm:grid-cols-2">
          <div>
            <Down label="넓은 구간" />
            <Box mine title="Nav2 주행" sub="출발지 ↔ 통로 앞" />
          </div>
          <div>
            <Down label="좁은 통로" />
            <Box
              mine
              title="모션 컨트롤러"
              sub="직진, 90도 회전(P제어), 이력 역순 후진"
            />
            <p className="py-1 text-center text-[11px] text-neutral-500">
              ↑ 마커까지의 거리
            </p>
            <Box
              mine
              title="ArUco 마커 측정"
              sub="전방 카메라 → solvePnP → 로봇 기준 좌표"
            />
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
        제가 구현한 부분
      </p>
    </div>
  )
}
