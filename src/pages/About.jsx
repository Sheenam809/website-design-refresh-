import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { SCHOOL_CODE } from '../data/site'

export default function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Building compassionate, skilled and confident healthcare professionals since 2012"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-tag">Our Story</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>
                Rashtriya Nursing School
              </h2>
              <p>
                Rashtriya Nursing School, managed by Samanta Bahuuddeshiya Education
                Society, is a premier nursing institution located in Chandrapur,
                Maharashtra. Established in 2012, the school has been dedicated to
                providing quality nursing education and producing skilled healthcare
                professionals who serve communities across India.
              </p>
              <p>
                Our ANM (Auxiliary Nurse Midwifery) program was established in 2012,
                and our GNM (General Nursing & Midwifery) program launched in 2024. Both
                programs are designed to meet the growing demand for qualified nursing
                professionals in hospitals, clinics, and community health settings.
              </p>
              <p>
                We believe in a holistic approach to nursing education — combining
                rigorous academic training with extensive clinical experience, community
                outreach, and values-based learning that shapes not just skilled
                professionals, but compassionate caregivers.
              </p>
            </div>
            <div className="about-image">
              <img
                src="/images/nursing-college-campus.jpg"
                alt="Rashtriya Nursing School campus"
              />
              <div className="badge-float">
                <strong>School Code: {SCHOOL_CODE}</strong>
                <span>Chandrapur, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section bg-tint">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Our Purpose</span>
          </div>
          <h2 className="section-title">Vision &amp; Mission</h2>
          <p className="section-subtitle">
            Guiding principles that shape everything we do.
          </p>
          <div className="vm-grid">
            <div className="vm-card">
              <div className="vm-icon">🎯</div>
              <h3>Our Vision</h3>
              <p>
                To be a center of excellence in nursing education, producing
                compassionate, competent, and confident healthcare professionals who
                serve communities with dedication and integrity.
              </p>
            </div>
            <div className="vm-card">
              <div className="vm-icon">🚀</div>
              <h3>Our Mission</h3>
              <p>
                To provide quality nursing education through a blend of theoretical
                knowledge, practical training, and clinical experience. To foster a
                culture of lifelong learning, ethical practice, and community service
                among our students.
              </p>
            </div>
            <div className="vm-card">
              <div className="vm-icon">💎</div>
              <h3>Our Values</h3>
              <p>
                Compassion, integrity, excellence, and service. We instill these core
                values in every student, ensuring they carry them into their
                professional lives as healthcare providers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="about-stats" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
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
            <div className="stat">
              <div className="num">120+</div>
              <div className="label">Seats Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="section bg-tint">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Management</span>
          </div>
          <h2 className="section-title">Managing Society</h2>
          <p className="section-subtitle">
            Samanta Bahuuddeshiya Education Society
          </p>
          <div className="message-card">
            <div className="message-avatar">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Chairman"
              />
            </div>
            <div className="message-body">
              <h3>Chairman's Message</h3>
              <p>
                "At Rashtriya Nursing School, we believe that nursing is not just a
                profession — it is a calling. Since 2012, we have been committed to
                nurturing healthcare professionals who combine clinical excellence with
                genuine compassion. Our students are trained to serve communities with
                dedication, integrity, and the highest standards of patient care."
              </p>
              <p>
                "We invite you to join our family and become part of a legacy that is
                shaping the future of healthcare in India."
              </p>
              <div className="message-sign">
                <strong>— Chairman</strong>
                <span>Samanta Bahuuddeshiya Education Society</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-box">
            <h2>Want to Learn More?</h2>
            <p>Explore our courses or get in touch with our admissions team.</p>
            <div className="hero-buttons">
              <Link to="/courses" className="btn btn-primary">View Courses →</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
