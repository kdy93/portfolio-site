import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import MediaPlaceholder from './MediaPlaceholder'

const PAGE_SIZE = 4

export default function Work() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(projects.length / PAGE_SIZE)
  const start = (page - 1) * PAGE_SIZE
  const visible = projects.slice(start, start + PAGE_SIZE)

  const goToPage = (p) => {
    setPage(p)
    document.getElementById('work')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section id="work" className="px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-medium tracking-[0.3em] text-cyan-400/80 uppercase">
          Work
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Featured Projects
        </h2>
        <p className="mt-4 max-w-xl text-neutral-400">
          문서화되지 않은 통신 프로토콜을 뜯어보는 일부터, 적성에 안 맞는
          영역에서 방향을 잃었다가 다시 찾은 일까지 — 최신 프로젝트부터
          순서대로 정리했습니다. 카드를 클릭하면 자세한 내용을 볼 수
          있습니다.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {visible.map((p) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-cyan-400/40 hover:bg-neutral-900/70"
            >
              <MediaPlaceholder className="aspect-video" label="사진/영상 추가 예정" />
              <p className="mt-5 text-xs font-medium text-neutral-500">
                {p.period}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-cyan-300">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-neutral-400">
                {p.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-neutral-800/80 px-2.5 py-1 text-xs text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-5 text-sm font-medium text-cyan-400 opacity-0 transition group-hover:opacity-100">
                자세히 보기 →
              </span>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              onClick={() => goToPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-full px-3 py-1.5 text-sm text-neutral-500 transition hover:text-white disabled:opacity-30 disabled:hover:text-neutral-500"
              aria-label="이전 페이지"
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => goToPage(p)}
                className={`h-8 w-8 rounded-full text-sm font-medium transition ${
                  p === page
                    ? 'bg-cyan-400 text-neutral-950'
                    : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => goToPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="rounded-full px-3 py-1.5 text-sm text-neutral-500 transition hover:text-white disabled:opacity-30 disabled:hover:text-neutral-500"
              aria-label="다음 페이지"
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
