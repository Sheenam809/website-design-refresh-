import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { COURSES } from '../data/site'

export default function Courses() {
  return (
    <>
      <PageHeader
        title="Courses Offered"
        subtitle="Industry-relevant nursing programs designed for excellence in healthcare"
        breadcrumbs={[{ label: 'Courses' }]}
      />

      <section className="section">
        <div className="container">
          <div className="courses-grid">
            {COURSES.map((course) => (
              <div className="course-card" key={course.slug}>
                <div className="course-img">
                  <img src={course.image} alt={course.title} />
                </div>
                <div className="course-body">
                  <span className="tag">Since {course.established}</span>
                  <h3>{course.title}</h3>
                  <div className="since">{course.fullTitle}</div>
                  <p>{course.overview}</p>
                  <div className="course-meta">
                    <div className="meta-item">
                      <span className="meta-label">Duration</span>
                      <span className="meta-value">{course.duration}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Seats</span>
                      <span className="meta-value">{course.seats}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Fee</span>
                      <span className="meta-value">{course.fee}</span>
                    </div>
                  </div>
                  <ul className="course-features">
                    {course.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <Link to={`/courses/${course.slug}`} className="btn btn-accent">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Apply?</h2>
            <p>Start your journey towards a rewarding career in nursing.</p>
            <div className="hero-buttons">
              <Link to="/admission" className="btn btn-primary">Apply Now →</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
