import { Box, Down } from './parts'

export default function Vision60Diagram() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="mx-auto max-w-md">
        <Box
          title="Vision60 (사족보행 로봇)"
          sub="ROS2 토픽: 오도메트리, 속도, TF, 몸체 높이, 배터리"
        />
        <Down label="무선 · ROS2 토픽 구독" />
        <div className="rounded-lg border border-cyan-400/60 bg-cyan-400/10 p-3">
          <p className="text-center text-sm font-medium text-cyan-200">
            중계 서버 (Ubuntu 노트북 · Python rclpy)
          </p>
          <ol className="mt-3 space-y-1 text-xs text-neutral-300">
            <li>① 로봇 상태 토픽 구독</li>
            <li>② 가공: 시작 위치 기준 좌표, 자세 0~1 정규화</li>
            <li>③ Protobuf로 직렬화 → UDP 전송, 응답으로 연결 확인</li>
          </ol>
        </div>
        <Down label="유선 LAN" />
        <Box
          title="렌더링 서버 (언리얼 엔진 5)"
          sub="외주사 담당 · 받은 데이터로 가상 로봇을 움직임"
        />
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
        제가 구현한 부분
      </p>
    </div>
  )
}
