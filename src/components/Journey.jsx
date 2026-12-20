import { journey } from '../data/journey'
import MediaPlaceholder from './MediaPlaceholder'

const SKILL_COLORS = [
  'text-cyan-300',
  'text-violet-300',
  'text-emerald-300',
  'text-amber-300',
  'text-rose-300',
  'text-sky-300',
]

export default function Journey() {
  return (
    <section id="journey" className="px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-medium tracking-[0.3em] text-cyan-400/80 uppercase">
          My Journey
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          How I Got Here
        </h2>
        <p className="mt-4 max-w-xl text-neutral-400">
          자동화와 제어에 대한 흥미가 로봇을 만드는 일로 이어지기까지의
          기록입니다.
        </p>

        <ol className="mt-16 space-y-16 border-l border-neutral-800 pl-8">
          {journey.map((step) => (
            <li key={step.stage} className="relative">
              <span
                className={`absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full ${
                  step.current ? 'bg-cyan-400' : 'bg-neutral-600'
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-sm text-neutral-500">{step.period}</span>
                {step.current && (
                  <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-xs font-medium text-cyan-300">
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {step.stage}
              </h3>
              {step.skills && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {step.skills.map((skill, si) => (
                    <span
                      key={skill}
                      className={`rounded-md border border-neutral-800 bg-neutral-900/60 px-2.5 py-1 text-xs font-medium ${
                        SKILL_COLORS[si % SKILL_COLORS.length]
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4">
                {step.image ? (
                  <img
                    src={step.image}
                    alt={step.stage}
                    className="aspect-[21/6] w-full rounded-xl object-cover"
                  />
                ) : (
                  <MediaPlaceholder className="aspect-[21/6] w-full" />
                )}
                <div className="mt-4">
                  <p className="font-bold text-white">{step.headline}</p>
                  {Array.isArray(step.body) ? (
                    <ul className="mt-2 space-y-2">
                      {step.body.map((paragraph, pi) => (
                        <li key={pi} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <p className="leading-relaxed text-neutral-400">
                            {paragraph}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 leading-relaxed text-neutral-400">
                      {step.body}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
