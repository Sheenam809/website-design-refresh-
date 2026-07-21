import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { COURSES, PHONE, EMAIL } from '../data/site'

export default function Admission() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', email: '', phone: '', course: '' })
    }, 4000)
  }

  return (
    <>
      <PageHeader
        title="Admission"
        subtitle="Begin your journey in nursing education"
        breadcrumbs={[{ label: 'Admission' }]}
      />

      <section className="section">
        <div className="container">
          <div className="admission-grid">
            {/* Steps */}
            <div className="admission-steps">
              <h3 style={{ marginBottom: '24px' }}>Admission Process</h3>
              <div className="step">
                <div className="step-num">1</div>
                <div>
                  <h3>Application</h3>
                  <p>
                    Fill out the admission application form online or visit our campus.
                    Submit required documents and pay the application fee.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-num">2</div>
                <div>
                  <h3>Document Verification</h3>
                  <p>
                    Our admissions team verifies your eligibility, academic records, and
                    supporting documents.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-num">3</div>
                <div>
                  <h3>Counselling</h3>
                  <p>
                    Attend a counselling session where we discuss course details, career
                    prospects, and answer your questions.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-num">4</div>
                <div>
                  <h3>Fee Payment &amp; Enrollment</h3>
                  <p>
                    Complete the fee payment and enroll. Welcome to the Rashtriya Nursing
                    School family!
                  </p>
                </div>
              </div>
            </div>

            {/* Quick info card */}
            <div className="admission-card">
              <h3>Quick Information</h3>
              <ul>
                {COURSES.map((c) => (
                  <li key={c.slug}>
                    <span>{c.title}</span>
                    <span>{c.seats} seats</span>
                  </li>
                ))}
                <li>
                  <span>Application Fee</span>
                  <span>₹500</span>
                </li>
                <li>
                  <span>Last Date</span>
                  <span>July 31, 2026</span>
                </li>
              </ul>
              <a href={`tel:${PHONE}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}>
                📞 Call: {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'white', borderColor: 'white' }}>
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="section bg-tint">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Requirements</span>
          </div>
          <h2 className="section-title">Eligibility Criteria</h2>
          <p className="section-subtitle">
            Check the eligibility requirements for each program.
          </p>
          <div className="eligibility-grid">
            {COURSES.map((c) => (
              <div className="eligibility-card" key={c.slug}>
                <h3>{c.title}</h3>
                <div className="eligibility-row">
                  <span className="eligibility-label">Duration:</span>
                  <span>{c.duration}</span>
                </div>
                <div className="eligibility-row">
                  <span className="eligibility-label">Seats:</span>
                  <span>{c.seats}</span>
                </div>
                <div className="eligibility-row">
                  <span className="eligibility-label">Eligibility:</span>
                  <span>{c.eligibility}</span>
                </div>
                <div className="eligibility-row">
                  <span className="eligibility-label">Annual Fee:</span>
                  <span>{c.fee}</span>
                </div>
                <Link to={`/courses/${c.slug}`} className="btn btn-accent" style={{ marginTop: '16px' }}>
                  Course Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="section">
        <div className="container">
          <div className="section-tag-wrap">
            <span className="section-tag">Apply</span>
          </div>
          <h2 className="section-title">Quick Application Form</h2>
          <p className="section-subtitle">
            Fill in your details and our team will contact you shortly.
          </p>
          <div className="admission-form-wrap">
            {submitted && (
              <div className="form-msg ok">
                ✓ Thank you! Your application has been submitted. We will contact you soon.
              </div>
            )}
            <form className="contact-form admission-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter your email"
                  />
                </div>
                <div className="form-group">
                  <label>Course of Interest *</label>
                  <select
                    required
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    className="form-select"
                  >
                    <option value="">Select a course</option>
                    {COURSES.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                Submit Application →
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
