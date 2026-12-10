import { Link } from 'react-router-dom'
import { routes } from '../config/routes'

export function HomePage() {
  return (
    <section className="my-auto grid gap-12 py-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
      <div>
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-mail-red">
          A little more personal
        </p>
        <h1 className="max-w-2xl font-display text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl">
          Some things deserve more than a text.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-ink">
          Write a note, dress it up like a letter, and share a link. Your
          recipient gets the pleasure of opening it—no account needed.
        </p>
        <Link
          to={routes.create}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-mail-red px-6 py-3 font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mail-red"
        >
          Write your first letter
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto grid aspect-[4/3] w-full max-w-sm place-items-center rounded-[2rem] border border-line bg-envelope p-8 shadow-sm"
      >
        <div className="grid aspect-[1.4/1] w-full max-w-xs place-items-center rounded-xl border border-mail-red/30 bg-paper shadow-md">
          <span className="font-display text-3xl italic text-mail-red">
            for you
          </span>
        </div>
      </div>
    </section>
  )
}
