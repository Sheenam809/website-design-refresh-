import { Link } from 'react-router-dom'
import { NAV, PHONE, EMAIL, ADDRESS_LINES, SCHOOL_CODE } from '../data/site'

export default function Footer() {
  const quickLinks = NAV.filter((n) => n.label !== 'HOME')

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src="/images/image copy copy copy copy copy.png" alt="Rashtriya Nursing School" className="footer-logo" />
            </div>
            <div>
              <h3>Rashtriya Nursing School</h3>
              <div className="managed">Managed by Samanta Bahuuddeshiya Education Society</div>
              <p>
                Excellence in nursing education and healthcare training. Building
                compassionate, skilled and confident healthcare professionals since 2012.
              </p>
              <div className="footer-badges">
                <span className="fbadge">School Code: {SCHOOL_CODE}</span>
                <span className="fbadge">ANM Since 2012</span>
                <span className="fbadge">GNM Since 2024</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="footer-col">
            <h4>Our Courses</h4>
            <ul>
              <li><Link to="/courses/anm">ANM (Auxiliary Nurse Midwifery)</Link></li>
              <li><Link to="/courses/gnm">GNM (General Nursing & Midwifery)</Link></li>
              <li><Link to="/courses">All Courses</Link></li>
              <li><Link to="/admission">Admission Process</Link></li>
              <li><Link to="/facilities">Facilities</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <span className="fc-icon">📍</span>
                <span>{ADDRESS_LINES.join(', ')}</span>
              </li>
              <li>
                <span className="fc-icon">📞</span>
                <a href={`tel:${PHONE}`}>{PHONE}</a>
              </li>
              <li>
                <span className="fc-icon">✉️</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Rashtriya Nursing School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
