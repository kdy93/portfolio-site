export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 sm:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-4xl">
        <p className="mb-4 text-xs font-medium tracking-[0.3em] text-cyan-400/80 uppercase">
          Portfolio 2026
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
          KDY
          <br />
          <span className="text-neutral-500">Dong Yeop Kim</span>
        </h1>
        <p className="mt-6 text-lg font-medium text-cyan-300/90 sm:text-xl">
          Robotics Software Engineer
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          로보틱스 회사에서 로봇팔과 모바일 매니퓰레이터를 하나의 시스템으로
          통합 관제하는 개발을 했습니다. 지금은 로봇이 주변 상황을 스스로
          인지하고 판단해서 움직이는 응용 소프트웨어를 만드는 일에 가장 큰
          흥미를 느끼고, 그 방향으로 나아가고 있습니다.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#journey"
            className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300"
          >
            Let&apos;s Connect →
          </a>
          <a
            href="https://github.com/kdy93"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
