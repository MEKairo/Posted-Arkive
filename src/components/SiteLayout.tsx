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
            <span aria-hidden="true">✦</span>
            <span>Posted Arkive</span>
          </NavLink>
          <span className="header-note">PRIVATE CORRESPONDENCE&nbsp; / &nbsp;NO. 01</span>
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

      <footer className="site-footer">
        <span>CREATE FREELY</span>
        <span aria-hidden="true">✦</span>
        <span>KEEP WHAT MATTERS</span>
      </footer>
    </div>
  )
}
