import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { TEACHING_FACULTY, NON_TEACHING_FACULTY } from '../data/site'

export default function Faculty() {
  return (
    <>
      <PageHeader
        title="Our Faculty"
        subtitle="Experienced and dedicated educators shaping the next generation of nurses"
        breadcrumbs={[{ label: 'Faculty' }]}
      />

      {/* Category cards */}
      <section className="section">
        <div className="container">
          <div className="faculty-cat-grid">
            <Link to="/faculty/teaching" className="faculty-cat-card">
              <div className="fc-cat-icon">👩‍⚕️</div>
              <h3>Teaching Faculty</h3>
              <p>
                Qualified and experienced nursing educators with clinical expertise across
                all specialties.
              </p>
              <span className="fc-cat-count">{TEACHING_FACULTY.length} members</span>
              <span className="btn btn-accent" style={{ marginTop: '16px' }}>View Teaching Faculty →</span>
            </Link>
            <Link to="/faculty/non-teaching" className="faculty-cat-card">
              <div className="fc-cat-icon">🏢</div>
              <h3>Non-Teaching Faculty</h3>
              <p>
                Dedicated administrative and support staff ensuring smooth operations
                across the institution.
              </p>
              <span className="fc-cat-count">{NON_TEACHING_FACULTY.length} members</span>
              <span className="btn btn-accent" style={{ marginTop: '16px' }}>View Non-Teaching Faculty →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Preview: Teaching */}
      <section className="section bg-tint">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Teaching</span>
          </div>
          <h2 className="section-title">Teaching Faculty Preview</h2>
          <p className="section-subtitle">Meet some of our distinguished educators.</p>
          <div className="faculty-grid">
            {TEACHING_FACULTY.slice(0, 4).map((m) => (
              <div className="faculty-card" key={m.name}>
                <div className="faculty-img">
                  <img src={m.image} alt={m.name} />
                </div>
                <div className="faculty-body">
                  <h3>{m.name}</h3>
                  <div className="faculty-desig">{m.designation}</div>
                  <p className="faculty-qual">{m.qualification}</p>
                  <p className="faculty-dept">{m.department}</p>
                  <span className="faculty-exp">{m.experience} Experience</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/faculty/teaching" className="btn btn-accent">View All Teaching Faculty →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
