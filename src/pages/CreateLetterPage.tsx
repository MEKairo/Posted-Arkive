import { Link } from 'react-router-dom'
import { routes } from '../config/routes'

export function CreateLetterPage() {
  return (
    <section className="mx-auto my-auto w-full max-w-2xl py-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mail-red">
        New letter
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Your letter starts here.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-ink">
        The editor will be added in a later phase. This starter route is ready
        for the letter-writing flow.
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
