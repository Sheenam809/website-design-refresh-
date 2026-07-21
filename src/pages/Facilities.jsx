import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { FACILITY_DETAILS } from '../data/site'

export default function Facilities() {
  return (
    <>
      <PageHeader
        title="Our Facilities"
        subtitle="Modern infrastructure to support comprehensive nursing education"
        breadcrumbs={[{ label: 'Facilities' }]}
      />

      <section className="section">
        <div className="container">
          <div className="facilities-detail-grid">
            {FACILITY_DETAILS.map((f, i) => (
              <div
                className={`facility-detail-card ${i % 2 === 1 ? 'reverse' : ''}`}
                key={f.title}
              >
                <div className="fdc-img">
                  <img src={f.image} alt={f.title} />
                </div>
                <div className="fdc-body">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <ul className="fdc-features">
                    {f.features.map((feat) => (
                      <li key={feat}>
                        <span className="fdc-check">✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container">
          <div className="cta-box">
            <h2>Experience Our Campus</h2>
            <p>Schedule a visit to see our facilities firsthand.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Contact Us →</Link>
              <Link to="/gallery" className="btn btn-outline">View Gallery</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
