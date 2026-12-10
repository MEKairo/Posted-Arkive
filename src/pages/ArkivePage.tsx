import { Link } from 'react-router-dom'
import { routes } from '../config/routes'

export function ArkivePage() {
  return (
    <section className="mx-auto my-auto w-full max-w-2xl py-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mail-red">
        My Arkive
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Keep the letters that matter.
      </h1>
      <p className="mt-5 text-lg leading-8 text-muted-ink">
        Sign-in and personal letter collections will be added in a later phase.
      </p>
      <Link
        to={routes.home}
        className="mt-8 inline-flex rounded-full border border-line px-5 py-3 font-medium text-ink hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mail-red"
      >
        Back to home
      </Link>
    </section>
  )
}
