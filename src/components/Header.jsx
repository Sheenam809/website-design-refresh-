import { LOGO } from '../data/site'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-logo">
          <img src={LOGO} alt="Rashtriya Nursing School logo" className="header-logo-img" />
        </div>
        <div className="header-center">
          <h1 className="header-title">RASHTRIYA NURSING SCHOOL</h1>
          <div className="header-managed">(Managed by Samanta Bahuuddeshiya Education Society)</div>
        </div>
        <div className="header-logo">
          <img src={LOGO} alt="Rashtriya Nursing School logo" className="header-logo-img" />
        </div>
      </div>
    </header>
  )
}
