import { Box, Down } from './parts'
import UnmannedMarketEnvironment from './UnmannedMarketEnvironment'

function Stage({ step, title, purpose, children }) {
  return (
    <div className="grid gap-3 rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-5">
      <div>
        <p className="flex items-center gap-2 font-semibold text-neutral-100">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-[11px] text-neutral-100">
            {step}
          </span>
          {title}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
          {purpose}
        </p>
      </div>
      <div className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
        {children}
      </div>
    </div>
  )
}

function OrderFlow() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-4 sm:p-6">
      <Stage
        step="1"
        title="웹 주문"
        purpose="고객이 웹에서 상품과 수량을 골라 주문합니다."
      >
        <Box title="쇼핑몰 웹" sub="상품 선택, 주문" />
      </Stage>
      <Down label="주문 정보" />
      <Stage
        step="2"
        title="관제"
        purpose="주문을 카트에 배정하고, 카트와 로봇팔에 차례로 작업을 지시합니다."
      >
        <Box title="관제 서버" sub="주문 배정, 작업 순서 관리 (HTTP로 지시)" />
      </Stage>
      <Down label="배정된 카트 출발" />
      <Stage
        step="3"
        title="카트 주행"
        purpose="카트가 주문한 상품의 매대를 돌며 물건을 싣고, 계산대까지 운반합니다."
      >
        <Box title="카트 로봇 2대" sub="Nav2 주행, 매대·계산대 도킹" />
      </Stage>
      <Down label="매대 도착" />
      <Stage
        step="4"
        title="상품 픽업"
        purpose="로봇팔이 진열대에서 주문한 상품을 집어 카트(픽업 박스)에 담습니다."
      >
        <Box mine title="픽업 서버" sub="수량만큼 반복, 성공 판정" />
        <Box mine title="SmolVLA 모델" sub="YOLO 박스로 상품 표시" />
        <Box title="픽업 로봇팔" sub="OMX-AI" />
      </Stage>
      <Down label="상품을 싣고 계산대 도착" />
      <Stage
        step="5"
        title="상품 포장"
        purpose="로봇팔이 카트(픽업 박스)의 상품을 꺼내 포장 바구니에 담습니다."
      >
        <Box mine title="포장 서버" sub="빈 적재함 판정, 재시도" />
        <Box title="ACT 모델" sub="팀원이 학습" />
        <Box title="포장 로봇팔" sub="OMX-AI" />
      </Stage>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-sm border border-cyan-400/60 bg-cyan-400/10" />
        제가 구현한 부분 (나머지는 팀원 담당 또는 기존 장비)
      </p>
    </div>
  )
}

export default function UnmannedMarketDiagram() {
  return (
    <>
      <h3 className="mb-4 font-semibold text-neutral-100">작업 환경</h3>
      <UnmannedMarketEnvironment />
      <h3 className="mt-8 mb-4 font-semibold text-neutral-100">
        주문 처리 흐름
      </h3>
      <OrderFlow />
    </>
  )
}
