import { NavLink, Outlet } from 'react-router-dom'
import { routes } from '../config/routes'

const navigationLinkClass = ({ isActive }: { isActive: boolean }) =>
  `site-nav__link${isActive ? ' active' : ''}`

export function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to={routes.home} className="brand-mark">
            <svg
              aria-hidden="true"
              className="brand-pixel"
              shapeRendering="crispEdges"
              viewBox="0 0 16 14"
            >
              <path d="M1 2h2V1h10v1h2v11H1z" fill="#efb85e" />
              <path d="M3 4h10v6h-1v1h-2v1H6v-1H4v-1H3z" fill="#30274a" />
              <path d="M3 4h10L8 9z" fill="#f1e4ce" />
            </svg>
            <span>Posted Arkive</span>
          </NavLink>
          <nav aria-label="Main navigation" className="site-nav">
            <NavLink to={routes.home} className={navigationLinkClass}>
              Compose
            </NavLink>
            <NavLink to={routes.arkive} className={navigationLinkClass}>
              My Arkive
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>
    </div>
  )
}
