import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import MediaPlaceholder from '../components/MediaPlaceholder'
import TimSyncDiagram from '../components/diagrams/TimSyncDiagram'
import {
  SiemensNetwork,
  HeidenhainAttempts,
} from '../components/diagrams/TimSyncFigures'
import DoosanDiagram from '../components/diagrams/DoosanDiagram'
import Vision60Diagram from '../components/diagrams/Vision60Diagram'
import DeliveryRobotDiagram from '../components/diagrams/DeliveryRobotDiagram'
import DeliveryRobotArchitecture from '../components/diagrams/DeliveryRobotArchitecture'
import UnmannedMarketDiagram from '../components/diagrams/UnmannedMarketDiagram'
import UnmannedMarketArchitecture from '../components/diagrams/UnmannedMarketArchitecture'
import { AnnotationPath, ModelCompare, YoloScope } from '../components/diagrams/UnmannedMarketFigures'

const figures = {
  'siemens-network': SiemensNetwork,
  'heidenhain-attempts': HeidenhainAttempts,
  'annotation-path': AnnotationPath,
  'model-compare': ModelCompare,
  'yolo-scope': YoloScope,
}

const diagrams = {
  'tim-sync': TimSyncDiagram,
  'doosan-exhibit': DoosanDiagram,
  'vision60-twin': Vision60Diagram,
  'delivery-robot': DeliveryRobotDiagram,
  'unmanned-market': UnmannedMarketDiagram,
}

const architectures = {
  'delivery-robot': DeliveryRobotArchitecture,
  'unmanned-market': UnmannedMarketArchitecture,
}

function Photo({ src, caption, square }) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noreferrer">
        <img
          src={src}
          alt={caption}
          loading="lazy"
          className={`w-full rounded-lg border border-neutral-800 transition hover:border-cyan-400/40 ${square ? 'aspect-square object-cover' : ''}`}
        />
      </a>
      {caption && (
        <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function Table({ columns, rows }) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-neutral-800">
      <table className="w-full text-left text-sm break-keep">
        <thead className="bg-neutral-900/60 text-xs text-neutral-400">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-3 py-2 font-medium sm:px-4">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells]) => (
            <tr key={head} className="border-t border-neutral-800 align-top">
              <th scope="row" className="px-3 py-2.5 font-normal text-neutral-300 sm:px-4">
                {head}
              </th>
              {cells.map((c, i) => (
                <td
                  key={c}
                  className={`px-3 py-2.5 sm:px-4 ${
                    i === cells.length - 1 ? 'text-cyan-200' : 'text-neutral-400'
                  }`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-neutral-400">프로젝트를 찾을 수 없습니다.</p>
        <Link to="/#work" className="text-cyan-400 hover:underline">
          ← Work로 돌아가기
        </Link>
      </div>
    )
  }

  const Diagram = diagrams[project.id]
  const Architecture = architectures[project.id]
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className="px-6 pt-28 pb-24 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/#work"
          className="text-sm text-neutral-500 transition hover:text-cyan-300"
        >
          ← Featured Projects로 돌아가기
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!project.role && (
            <span className="text-sm text-neutral-500">{project.period}</span>
          )}
          {project.status === 'lesson' && (
            <span className="rounded-full bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-amber-300">
              실패 · 회고
            </span>
          )}
        </div>
        <h1 className="mt-3 text-3xl leading-tight font-semibold text-white sm:text-4xl">
          {project.headline ?? project.title}
        </h1>
        {project.headline && (
          <p className="mt-3 text-lg text-neutral-400">{project.title}</p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-neutral-800/80 px-2.5 py-1 text-xs text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.role && (
          <dl className="mt-8 grid gap-x-6 gap-y-2 rounded-xl border border-neutral-800 bg-neutral-900/40 px-5 py-4 text-sm sm:grid-cols-[auto_1fr]">
            <dt className="text-neutral-500">소속</dt>
            <dd className="text-neutral-200">{project.period}</dd>
            <dt className="text-neutral-500">형태</dt>
            <dd className="text-neutral-200">{project.role.team}</dd>
            <dt className="text-neutral-500">담당</dt>
            <dd className="text-neutral-200">{project.role.part}</dd>
            {project.role.duration && (
              <>
                <dt className="text-neutral-500">기간</dt>
                <dd className="text-neutral-200">{project.role.duration}</dd>
              </>
            )}
          </dl>
        )}

        {project.cover ? (
          <figure className="mt-10">
            <img
              src={project.cover}
              alt={project.title}
              className="w-full rounded-xl border border-neutral-800"
            />
            {project.coverCaption && (
              <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
                {project.coverCaption}
              </figcaption>
            )}
          </figure>
        ) : (
          <MediaPlaceholder
            label="대표 사진 / 영상 추가 예정"
            className="mt-10 aspect-video w-full"
          />
        )}

        <div className="mt-12 space-y-12">
          {project.sections.map((section, si) => (
            <div key={section.heading} className="space-y-12">
              <section>
                <h2 className="text-sm font-semibold tracking-wide text-cyan-300 uppercase">
                  {section.heading}
                </h2>
                {section.lead && (
                  <p className="mt-3 text-lg font-semibold text-neutral-100">
                    {section.lead}
                  </p>
                )}
                {(Array.isArray(section.body)
                  ? section.body
                  : [section.body]
                ).map((para, i) => {
                  if (typeof para === 'string') {
                    return (
                      <p
                        key={i}
                        className="mt-3 leading-relaxed text-neutral-300"
                      >
                        {para}
                      </p>
                    )
                  }
                  const Figure = para.figure && figures[para.figure]
                  return (
                    <div key={i} className="mt-6 first:mt-4">
                      {para.tag && (
                        <p className="text-xs font-medium text-cyan-400/80">
                          {para.tag}
                        </p>
                      )}
                      <h3 className="font-semibold text-neutral-100">
                        {para.title}
                      </h3>
                      {[para.text].flat().map((t) => (
                        <p key={t} className="mt-1.5 leading-relaxed text-neutral-300">
                          {t}
                        </p>
                      ))}
                      {para.table && <Table {...para.table} />}
                      {Figure && <Figure />}
                      {para.video && (
                        <figure className="mt-4">
                          <video
                            src={para.video.src}
                            poster={para.video.poster}
                            controls
                            muted
                            loop
                            playsInline
                            preload="none"
                            className="w-full rounded-lg border border-neutral-800"
                          />
                          {para.video.caption && (
                            <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
                              {para.video.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                      {para.images &&
                        (para.images.some((img) => img.wide) ? (
                          <div className="mt-4 space-y-6">
                            {para.images.map((img) => (
                              <div
                                key={img.src}
                                className={
                                  img.wide ? '' : 'sm:mx-auto sm:max-w-md'
                                }
                              >
                                <Photo {...img} />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div
                            className={`mt-4 grid gap-4 ${para.images.length > 2 ? 'sm:grid-cols-3' : para.images.length > 1 ? 'sm:grid-cols-2' : 'sm:mx-auto sm:max-w-md'}`}
                          >
                            {para.images.map((img) => (
                              <Photo key={img.src} {...img} />
                            ))}
                          </div>
                        ))}
                    </div>
                  )
                })}
              </section>
              {si === 0 && Diagram && (
                <section>
                  <h2 className="text-sm font-semibold tracking-wide text-cyan-300 uppercase">
                    시스템 구성
                  </h2>
                  <div className="mt-4">
                    <Diagram />
                  </div>
                  {Architecture && (
                    <>
                      <h3 className="mt-8 font-semibold text-neutral-100">
                        소프트웨어 구조와 통신
                      </h3>
                      <div className="mt-4">
                        <Architecture />
                      </div>
                    </>
                  )}
                </section>
              )}
            </div>
          ))}
        </div>

        {project.media && project.media.length > 0 && (
          <div className="mt-14">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-300 uppercase">
              갤러리
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {project.media.map((img) => (
                <Photo key={img.src} {...img} square />
              ))}
            </div>
          </div>
        )}

        {project.media && project.media.length === 0 && (
          <div className="mt-14">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-300 uppercase">
              갤러리
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <MediaPlaceholder className="aspect-square" label="사진 추가" />
              <MediaPlaceholder className="aspect-square" label="사진 추가" />
              <MediaPlaceholder className="aspect-square" label="사진 추가" />
            </div>
          </div>
        )}

        <div className="mt-20 flex items-center justify-between border-t border-neutral-800 pt-8 text-sm">
          {prev ? (
            <Link
              to={`/projects/${prev.id}`}
              className="text-neutral-400 transition hover:text-cyan-300"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/projects/${next.id}`}
              className="text-right text-neutral-400 transition hover:text-cyan-300"
            >
              {next.title} →
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
