import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { HERO_SLIDES, COURSES, FACILITIES, TESTIMONIALS, SCHOOL_CODE } from '../data/site'

export default function Home() {
  const slideRef = useRef(null)

  return (
    <>
      {/* ===== HERO with horizontal marquee slider ===== */}
      <section className="hero">
        <div className="hero-slider" ref={slideRef}>
          {[...HERO_SLIDES, ...HERO_SLIDES, ...HERO_SLIDES].map((img, i) => (
            <div
              key={i}
              className="hero-slide"
              style={{ backgroundImage: `url('${img}')` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">Admissions Open 2026–27</div>
          <h2>Rashtriya Nursing School</h2>
          <h3>Excellence in Nursing Education &amp; Healthcare Training</h3>
          <p>
            Building compassionate, skilled and confident healthcare professionals through quality nursing education. ANM &amp; GNM courses in Chandrapur, Maharashtra.
          </p>
          <div className="hero-badges">
            <span className="hero-badge hero-badge-pink">School Code : {SCHOOL_CODE}</span>
            <span className="hero-badge hero-badge-pink">ANM Since 2012</span>
            <span className="hero-badge hero-badge-pink">GNM Since 2024</span>
          </div>
          <div className="hero-buttons">
            <Link to="/admission" className="btn btn-primary">Apply Now →</Link>
            <a href="/brochure.pdf" download className="btn btn-secondary">
              ⬇ Download Brochure
            </a>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="section bg-tint">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-tag">About Us</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Nurturing Healthcare Heroes
              </h2>
              <p>
                Rashtriya Nursing School, managed by Samanta Bahuuddeshiya Education
                Society, has been a pillar of nursing education in Chandrapur since 2012.
                We are committed to producing skilled, compassionate and confident
                healthcare professionals.
              </p>
              <p>
                Our ANM program was established in 2012 and our GNM program launched in
                2024, both designed to meet the growing demand for quality nursing
                professionals across India.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <div className="num">12+</div>
                  <div className="label">Years of Excellence</div>
                </div>
                <div className="stat">
                  <div className="num">5000+</div>
                  <div className="label">Nurses Trained</div>
                </div>
                <div className="stat">
                  <div className="num">98%</div>
                  <div className="label">Placement Rate</div>
                </div>
              </div>
              <Link to="/about" className="btn btn-accent" style={{ marginTop: '24px' }}>
                Read More →
              </Link>
            </div>
            <div className="about-image">
              <img
                src="/images/nursing-college-campus.jpg"
                alt="Rashtriya Nursing School campus building"
              />
              <div className="badge-float">
                <strong>12+ Years</strong>
                <span>of Healthcare Education</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COURSES PREVIEW ===== */}
      <section className="section">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Our Programs</span>
          </div>
          <h2 className="section-title">Courses Offered</h2>
          <p className="section-subtitle">
            Industry-relevant nursing programs designed for excellence in healthcare.
          </p>
          <div className="courses-grid">
            {COURSES.map((course) => (
              <div className="course-card" key={course.slug}>
                <div className="course-img">
                  <img src={course.image} alt={course.title} />
                </div>
                <div className="course-body">
                  <span className="tag">{course.established}</span>
                  <h3>{course.title}</h3>
                  <div className="since">{course.fullTitle}</div>
                  <p>{course.overview}</p>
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

      {/* ===== FACILITIES PREVIEW ===== */}
      <section className="section bg-tint">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Infrastructure</span>
          </div>
          <h2 className="section-title">Our Facilities</h2>
          <p className="section-subtitle">
            Modern infrastructure to support comprehensive nursing education.
          </p>
          <div className="facilities-grid">
            {FACILITIES.slice(0, 8).map((f) => (
              <div className="facility-card facility-card-img" key={f.title}>
                <div className="facility-card-photo">
                  <img src={f.image} alt={f.title} />
                </div>
                <div className="facility-card-content">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/facilities" className="btn btn-accent">View All Facilities →</Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS — continuous 3-card scroll ===== */}
      <section className="section">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Testimonials</span>
          </div>
          <h2 className="section-title">What Our Students Say</h2>
          <p className="section-subtitle">
            Hear from our alumni, students, and parents about their experience.
          </p>
        </div>
        <div className="testimonial-scroll-viewport">
          <div className="testimonial-scroll-track">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div className="testimonial-scroll-card" key={i}>
                <div className="tsc-photo">
                  <img src={t.image} alt={t.name} />
                </div>
                <div className="testimonial-stars">
                  {'★'.repeat(t.rating)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <span className="testimonial-current">{t.currentRole}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Begin Your Nursing Career?</h2>
            <p>
              Join Rashtriya Nursing School and become part of a legacy of healthcare
              excellence. Admissions open for 2026–27.
            </p>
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
