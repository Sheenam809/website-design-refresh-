import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const location = useLocation()

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileExpanded(null)
  }

  return (
    <>
      {/* Desktop nav */}
      <nav className="nav">
        <div className="container">
          <ul className="nav-list">
            {NAV.map((item) => (
              <li key={item.label} className="nav-item">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                >
                  {item.label}
                  {item.children && <span className="nav-caret">▾</span>}
                </NavLink>
                {item.children && (
                  <ul className="nav-dropdown">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <NavLink
                          to={child.to}
                          className={({ isActive }) =>
                            isActive ? 'dropdown-link active' : 'dropdown-link'
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile nav toggle */}
      <div className="mobile-nav">
        <button
          className="nav-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span>
            {mobileOpen ? '✕ Close' : '☰ Menu'}
          </span>
        </button>
        {mobileOpen && (
          <ul className="mobile-nav-list open">
            {NAV.map((item) =>
              item.children ? (
                <li key={item.label}>
                  <button
                    className="mobile-nav-link mobile-nav-parent"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.label ? null : item.label,
                      )
                    }
                  >
                    {item.label}
                    <span className="nav-caret">
                      {mobileExpanded === item.label ? '▴' : '▾'}
                    </span>
                  </button>
                  {mobileExpanded === item.label && (
                    <ul className="mobile-submenu">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <NavLink
                            to={child.to}
                            onClick={closeMobile}
                            className={({ isActive }) =>
                              isActive
                                ? 'mobile-nav-link active sub'
                                : 'mobile-nav-link sub'
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        )}
      </div>
    </>
  )
}
