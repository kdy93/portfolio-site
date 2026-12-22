import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import MediaPlaceholder from './MediaPlaceholder'

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured - b.featured)
const others = projects.filter((p) => !p.featured)

export default function Work() {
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
          로봇 시스템 통합과 통신 문제 해결을 중심으로 고른 대표 프로젝트입니다.
          카드를 클릭하면 문제·과정·결과를 볼 수 있습니다.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {featured.map((p) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-cyan-400/40 hover:bg-neutral-900/70"
            >
              {p.cover ? (
                <img
                  src={p.cover}
                  alt={p.title}
                  className="aspect-video w-full rounded-xl border border-neutral-800 object-cover"
                />
              ) : (
                <MediaPlaceholder
                  className="aspect-video"
                  label="사진/영상 추가 예정"
                />
              )}
              <p className="mt-5 text-xs font-medium text-neutral-500">
                {p.title} · {p.period}
              </p>
              <h3 className="mt-2 text-lg leading-snug font-semibold text-white group-hover:text-cyan-300">
                {p.headline}
              </h3>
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

        <h3 className="mt-24 text-xl font-semibold text-white">
          Other Projects
        </h3>
        <ul className="mt-6 divide-y divide-neutral-800 border-y border-neutral-800">
          {others.map((p) => (
            <li key={p.id}>
              <Link
                to={`/projects/${p.id}`}
                className="group flex flex-col gap-1 py-4 transition sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 text-xs text-neutral-500 sm:w-40">
                  {p.period}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-medium text-neutral-200 group-hover:text-cyan-300">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm text-neutral-500">
                    {p.summary}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-neutral-500">
                  {p.tags[0]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
