import { Link } from 'react-router-dom'

const links = [
  { href: '/#journey', label: 'Journey' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#work', label: 'Work' },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-neutral-950/70 px-6 py-5 backdrop-blur sm:px-10">
      <Link to="/" className="text-sm font-semibold tracking-widest text-white">
        KDY
      </Link>
      <nav className="hidden gap-8 text-sm text-neutral-400 sm:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="transition hover:text-white">
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="https://github.com/kdy93"
        target="_blank"
        rel="noreferrer"
        className="text-sm text-neutral-400 transition hover:text-white"
      >
        GitHub
      </a>
    </header>
  )
}
