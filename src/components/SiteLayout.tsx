import { NavLink, Outlet } from 'react-router-dom'
import { routes } from '../config/routes'

const navigationLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mail-red ${
    isActive
      ? 'bg-envelope text-ink'
      : 'text-muted-ink hover:bg-white/70 hover:text-ink'
  }`

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line/80">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <NavLink
            to={routes.home}
            className="font-display text-2xl font-semibold tracking-tight text-ink"
          >
            Posted Arkive
          </NavLink>
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            <NavLink to={routes.create} className={navigationLinkClass}>
              Write a letter
            </NavLink>
            <NavLink to={routes.arkive} className={navigationLinkClass}>
              My Arkive
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-10 sm:px-8 sm:py-16">
        <Outlet />
      </main>

      <footer className="border-t border-line/80 px-5 py-6 text-center text-sm text-muted-ink">
        Create freely. Share personally. Keep what matters.
      </footer>
    </div>
  )
}
