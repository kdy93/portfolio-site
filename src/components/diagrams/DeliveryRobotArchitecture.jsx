const MINE = { fill: 'rgba(34,211,238,0.10)', stroke: 'rgba(34,211,238,0.6)' }
const OTHER = { fill: 'rgba(23,23,23,0.9)', stroke: '#404040' }

const LINK = {
  ros: { color: '#60a5fa', label: 'ROS2 통신 (Topic · Action)' },
  http: { color: '#4ade80', label: 'HTTP' },
  call: { color: '#d4d4d4', label: '함수 호출 (같은 프로그램 안)' },
}

function Node({ x, y, w, h = 58, title, sub, mine }) {
  const c = mine ? MINE : OTHER
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" {...c} />
      <text
        x={x + w / 2}
        y={y + (sub ? 25 : h / 2 + 5)}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill={mine ? '#a5f3fc' : '#e5e5e5'}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + 44}
          textAnchor="middle"
          fontSize="11.5"
          fill="#a3a3a3"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function Edge({ d, type, both }) {
  const marker = `url(#dr-arrow-${type})`
  return (
    <path
      d={d}
      fill="none"
      stroke={LINK[type].color}
      strokeWidth="1.5"
      markerEnd={marker}
      markerStart={both ? marker : undefined}
    />
  )
}

function Label({ x, y, lines, type, anchor = 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="11.5" fill={LINK[type].color}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i ? 15 : 0} fill={i ? '#a3a3a3' : undefined}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

const chains = [
  {
    name: '웹 화면',
    steps: [
      ['웹 UI'],
      ['web_bridge_adapter', 'rosbridge · WebSocket'],
      ['팀원 task_manager_node', '/delivery/order 등 토픽'],
    ],
  },
  {
    name: 'LLM + LCD',
    steps: [
      ['팀원 task_manager_node'],
      ['리뷰 감정 추론 (Ollama)', 'ReviewEmotion 서비스'],
      ['LCD 표정 노드', 'reaction/state 토픽'],
    ],
  },
  {
    name: '신호등 인식',
    steps: [
      ['카메라 노드'],
      ['YOLO 검출 노드', 'camera/image_raw 토픽'],
      ['신호등 상태 노드', 'perception/detections 토픽'],
    ],
  },
  {
    name: '초음파 감지',
    steps: [
      ['초음파 센서 노드'],
      ['장애물 필터 노드', 'us_sensor/range 토픽'],
      ['Nav2 코스트맵', 'us_sensor/range_filtered 토픽'],
    ],
  },
]

export default function DeliveryRobotArchitecture() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 720 636"
          className="w-full min-w-[640px]"
          role="img"
          aria-label="배달로봇 소프트웨어 구조와 통신 흐름"
        >
          <defs>
            {Object.entries(LINK).map(([type, { color }]) => (
              <marker
                key={type}
                id={`dr-arrow-${type}`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L8 4 L0 8 z" fill={color} />
              </marker>
            ))}
          </defs>

          <rect x="1" y="1" width="718" height="292" rx="12" fill="rgba(38,38,38,0.25)" stroke="#333" />
          <text x="16" y="25" fontSize="13" fontWeight="600" fill="#d4d4d4">
            사용자 PC (Ubuntu · ROS2)
          </text>
          <rect x="1" y="400" width="718" height="235" rx="12" fill="rgba(38,38,38,0.25)" stroke="#333" />
          <text x="16" y="622" fontSize="13" fontWeight="600" fill="#d4d4d4">
            Pinky Pro (Raspberry Pi)
          </text>
          <text x="704" y="622" textAnchor="end" fontSize="11.5" fill="#737373">
            로봇 내장 AP로 Wi-Fi 연결
          </text>

          <Node x={20} y={70} w={170} title="Rviz" sub="지도 · 로봇 위치 시각화" />
          <Node mine x={285} y={70} w={165} title="TaskManager" sub="배달 작업 흐름 (상태 머신)" />
          <Node mine x={540} y={70} w={165} title="ArucoStreamClient" sub="마커 좌표 요청" />
          <Node mine x={285} y={210} w={165} title="MotionController" sub="직진 · 회전 P제어 · 후진" />
          <Node mine x={540} y={210} w={165} title="static TF 발행 노드" sub="카메라 좌표축 변환" />

          <Edge type="call" d="M450 99 H538" both />
          <Label type="call" x={495} y={89} lines={['함수 호출']} />
          <Edge type="call" d="M367 128 V208" />
          <Label type="call" x={357} y={172} anchor="end" lines={['함수 호출']} />
          <Edge type="ros" d="M540 239 H495 V150 H425 V130" />
          <Label type="ros" x={503} y={172} anchor="start" lines={['Topic', '/tf_static']} />

          <Node x={20} y={420} w={170} title="Nav2" sub="위치 추정 · 경로 계획 · 추종" />
          <Node x={20} y={536} w={170} title="LiDAR 드라이버" sub="주변 거리 측정" />
          <Node x={285} y={478} w={165} title="pinky_bringup" sub="모터 구동 · 오도메트리" />
          <Node mine x={540} y={478} w={165} title="ArUco Flask 서버" sub="카메라 촬영 · solvePnP" />

          <Edge type="ros" d="M60 420 V130" />
          <Label type="ros" x={70} y={322} anchor="start" lines={['Topic', '/map 등']} />
          <Edge type="ros" d="M285 99 H237 V376 H165 V418" both />
          <Label type="ros" x={229} y={196} anchor="end" lines={['Action', 'NavigateToPose']} />
          <Edge type="ros" d="M105 536 V480" />
          <Label type="ros" x={115} y={512} anchor="start" lines={['Topic  /scan']} />
          <Edge type="ros" d="M190 449 H237 V507 H283" />
          <Label type="ros" x={245} y={446} anchor="start" lines={['Topic', '/cmd_vel']} />
          <Edge type="ros" d="M345 268 V476" />
          <Label type="ros" x={353} y={342} anchor="start" lines={['Topic', '/cmd_vel']} />
          <Edge type="ros" d="M425 478 V270" />
          <Label type="ros" x={433} y={342} anchor="start" lines={['Topic', '/tf (odom)']} />
          <Edge type="http" d="M690 128 V190 H712 V380 H622 V476" both />
          <Label type="http" x={612} y={325} lines={['HTTP :5000', '/camera/start · stop', '/aruco_pose · /video_feed']} />
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-400">
        {Object.entries(LINK).map(([type, { color, label }]) => (
          <span key={type} className="flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-5"
              style={{ backgroundColor: color }}
            />
            {label}
          </span>
        ))}
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
          제가 작성한 코드
        </span>
      </div>

      <div className="mt-6 rounded-lg border border-dashed border-neutral-700 p-3 sm:p-4">
        <p className="text-center text-xs text-neutral-400">
          팀원 개발 모듈 (각자 환경에서 개발·테스트, 주행 제어와는 통합 전)
        </p>
        <div className="mt-3 space-y-3">
          {chains.map((c) => (
            <div key={c.name} className="sm:flex sm:items-center sm:gap-3">
              <p className="mb-1 w-20 shrink-0 text-xs text-neutral-400 sm:mb-0">
                {c.name}
              </p>
              <div className="grid flex-1 gap-1 sm:grid-cols-3 sm:gap-2">
                {c.steps.map(([title, via]) => (
                  <div
                    key={title}
                    className="flex flex-col justify-center rounded-md border border-neutral-800 bg-neutral-900/60 px-2 py-1.5 text-center"
                  >
                    {via && (
                      <p className="text-[11px] text-neutral-500">→ {via}</p>
                    )}
                    <p className="text-xs text-neutral-200">{title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
