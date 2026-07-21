import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="page-header">
      <div className="page-header-overlay" />
      <div className="container">
        <nav className="breadcrumbs">
          <Link to="/" className="crumb">Home</Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="crumb-sep">
              <span className="sep">/</span>
              {crumb.path ? (
                <Link to={crumb.path} className="crumb">{crumb.label}</Link>
              ) : (
                <span className="crumb current">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        {subtitle && <div className="page-header-subtitle">{subtitle}</div>}
        <h1 className="page-header-title">{title}</h1>
      </div>
    </section>
  )
}
