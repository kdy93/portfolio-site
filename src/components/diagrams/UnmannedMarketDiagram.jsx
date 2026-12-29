import { Box, Down } from './parts'

export default function UnmannedMarketDiagram() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/60 p-5 sm:p-6">
      <div className="mx-auto max-w-2xl">
        <div className="mx-auto max-w-sm">
          <Box title="웹 주문" sub="상품, 수량" />
          <Down />
          <Box title="관제 서버" sub="주문 할당, 카트·로봇팔 작업 순서" />
        </div>
        <div className="mt-1 grid gap-4 sm:grid-cols-3">
          <div>
            <Down label="HTTP" />
            <Box title="카트 로봇 2대" sub="Nav2 주행, 매대·계산대 도킹" />
          </div>
          <div>
            <Down label="HTTP · 상품, 수량, 카트" />
            <Box mine title="픽업 서버" sub="한 개씩 반복 실행, 성공 판정" />
            <Down label="문장 지시" />
            <Box
              mine
              title="YOLO 박스 + SmolVLA"
              sub="탑뷰에 집을 상품을 표시해 입력"
            />
            <Down />
            <Box title="진열대 로봇팔 (OMX-AI)" sub="진열대 → 카트 적재함" />
          </div>
          <div>
            <Down label="HTTP · 카트" />
            <Box mine title="포장 서버" sub="실행, 빈 적재함 판정, 재시도" />
            <Down />
            <Box title="ACT 모델" sub="바구니별 학습 (팀원 담당)" />
            <Down />
            <Box title="계산대 로봇팔 (OMX-AI)" sub="적재함 → 포장 바구니" />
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
