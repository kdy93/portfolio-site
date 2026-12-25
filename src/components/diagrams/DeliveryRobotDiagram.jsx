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

        <div className="mt-6 rounded-lg border border-dashed border-neutral-700 p-3">
          <p className="text-center text-xs text-neutral-400">
            팀원 개발 모듈 (개별 개발, 주행 제어와는 통합 전)
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Box title="웹 화면" sub="주문, 적재 완료 입력" />
            <Box title="신호등 인식" sub="YOLO" />
            <Box title="리뷰 감정 추론 + LCD 표정" sub="LLM" />
            <Box title="초음파 장애물 감지" sub="낮은 장애물 감지" />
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
