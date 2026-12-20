import { useState } from 'react'
import { SiRos, SiNvidia, SiHuggingface, SiYolo, SiLinux, SiPython, SiCplusplus } from 'react-icons/si'
import { TbRoute, TbAdjustmentsHorizontal, TbMap2, TbCube, TbAtom, TbBrandCSharp } from 'react-icons/tb'
import { techStack } from '../data/techStack'

const ICONS = {
  ROS2: SiRos,
  'MoveIt2 · MTC': TbRoute,
  ros2_control: TbAdjustmentsHorizontal,
  'SLAM · Nav2': TbMap2,
  Gazebo: TbCube,
  MuJoCo: TbAtom,
  'Isaac Lab': SiNvidia,
  LeRobot: SiHuggingface,
  YOLO: SiYolo,
  Linux: SiLinux,
  Python: SiPython,
  'C#': TbBrandCSharp,
  'C++': SiCplusplus,
}

const filters = [
  { key: 'all', label: 'All' },
  { key: 'daily', label: 'Daily Use' },
  { key: 'learning', label: 'Learning' },
]

export default function TechStack() {
  const [active, setActive] = useState('all')
  const visible =
    active === 'all' ? techStack : techStack.filter((t) => t.group === active)

  return (
    <section id="stack" className="px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-medium tracking-[0.3em] text-cyan-400/80 uppercase">
          Tech Stack
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Technical Arsenal
        </h2>

        <div className="mt-8 flex gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active === f.key
                  ? 'bg-cyan-400 text-neutral-950'
                  : 'border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {visible.map((t) => {
            const Icon = ICONS[t.name]
            return (
              <span
                key={t.name}
                className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-4 py-2 text-sm text-neutral-300"
              >
                {Icon && <Icon className="h-4 w-4 text-cyan-300/80" />}
                {t.name}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
