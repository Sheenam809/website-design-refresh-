import { useParams, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { COURSES } from '../data/site'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = COURSES.find((c) => c.slug === slug)

  if (!course) {
    return (
      <>
        <PageHeader title="Course Not Found" breadcrumbs={[{ label: 'Courses', path: '/courses' }, { label: 'Not Found' }]} />
        <section className="section">
          <div className="container" style={{ textAlign: 'center' }}>
            <p>The course you are looking for does not exist.</p>
            <Link to="/courses" className="btn btn-accent" style={{ marginTop: '20px' }}>
              ← Back to Courses
            </Link>
          </div>
        </section>
      </>
    )
  }

  const otherCourse = COURSES.find((c) => c.slug !== slug)

  return (
    <>
      <PageHeader
        title={course.title}
        subtitle={course.fullTitle}
        breadcrumbs={[
          { label: 'Courses', path: '/courses' },
          { label: course.title },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="course-detail-grid">
            <div className="course-detail-img">
              <img src={course.image} alt={course.title} />
            </div>
            <div className="course-detail-info">
              <span className="tag">Since {course.established}</span>
              <h2>{course.fullTitle}</h2>
              <p>{course.overview}</p>
              <div className="course-meta-detail">
                <div className="meta-card">
                  <span className="meta-label">Duration</span>
                  <span className="meta-value">{course.duration}</span>
                </div>
                <div className="meta-card">
                  <span className="meta-label">Total Seats</span>
                  <span className="meta-value">{course.seats}</span>
                </div>
                <div className="meta-card">
                  <span className="meta-label">Annual Fee</span>
                  <span className="meta-value">{course.fee}</span>
                </div>
                <div className="meta-card">
                  <span className="meta-label">Eligibility</span>
                  <span className="meta-value">{course.eligibility}</span>
                </div>
              </div>
              <Link to="/admission" className="btn btn-accent">Apply Now →</Link>
            </div>
          </div>

          <div className="course-highlights">
            <h3>Program Highlights</h3>
            <div className="highlights-grid">
              {course.highlights.map((h) => (
                <div className="highlight-item" key={h}>
                  <span className="highlight-check">✓</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum placeholder */}
          <div className="course-curriculum">
            <h3>Curriculum Overview</h3>
            <p className="course-curriculum-intro">
              The {course.title} curriculum covers the following key areas of study:
            </p>
            <div className="curriculum-grid">
              <div className="curriculum-item">
                <h4>Foundation Courses</h4>
                <p>Anatomy, Physiology, Microbiology, and Nursing Fundamentals.</p>
              </div>
              <div className="curriculum-item">
                <h4>Clinical Nursing</h4>
                <p>Medical-Surgical Nursing, Community Health, and Patient Care.</p>
              </div>
              <div className="curriculum-item">
                <h4>Specialized Training</h4>
                <p>Midwifery, Child Health, Mental Health, and Geriatric Care.</p>
              </div>
              <div className="curriculum-item">
                <h4>Clinical Practicum</h4>
                <p>Hospital rotations, community postings, and supervised practice.</p>
              </div>
            </div>
          </div>

          {/* Career opportunities */}
          <div className="course-careers">
            <h3>Career Opportunities</h3>
            <div className="careers-grid">
              <div className="career-item">🏥 Staff Nurse</div>
              <div className="career-item">👶 Midwife</div>
              <div className="career-item">🏘️ Community Health Worker</div>
              <div className="career-item">🏫 Nursing Educator</div>
              <div className="career-item">🏨 Hospital Administrator</div>
              <div className="career-item">💉 ICU / Critical Care Nurse</div>
            </div>
          </div>
        </div>
      </section>

      {/* Other course */}
      {otherCourse && (
        <section className="section bg-tint">
          <div className="container">
            <h2 className="section-title">Explore Other Courses</h2>
            <p className="section-subtitle">See what else we offer.</p>
            <div style={{ textAlign: 'center' }}>
              <Link to={`/courses/${otherCourse.slug}`} className="btn btn-accent">
                {otherCourse.title} ({otherCourse.fullTitle}) →
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
