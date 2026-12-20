export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 px-6 py-20 text-center sm:px-10">
      <p className="text-xs font-medium tracking-[0.3em] text-cyan-400/80 uppercase">
        Available for opportunities
      </p>
      <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
        Let&apos;s Build Something Together.
      </h2>
      <a
        href="mailto:kdydk93052753@gmail.com"
        className="mt-6 inline-block text-neutral-400 underline decoration-neutral-700 underline-offset-4 transition hover:text-cyan-300"
      >
        kdydk93052753@gmail.com
      </a>
      <div className="mt-8 flex justify-center gap-6 text-sm text-neutral-500">
        <a
          href="https://github.com/kdy93"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white"
        >
          GitHub
        </a>
      </div>
      <p className="mt-14 text-xs text-neutral-600">
        © {new Date().getFullYear()} Dong Yeop Kim
      </p>
    </footer>
  )
}
