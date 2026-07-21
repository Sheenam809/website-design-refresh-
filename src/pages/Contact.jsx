import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { PHONE, EMAIL, ADDRESS_LINES } from '../data/site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('ok')
    setTimeout(() => {
      setStatus(null)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 4000)
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with our admissions team"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Address</h3>
                  <p>{ADDRESS_LINES.join(', ')}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h3>Phone</h3>
                  <a href={`tel:${PHONE}`}>{PHONE}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕘</div>
                <div>
                  <h3>Office Hours</h3>
                  <p>Monday – Saturday: 9:00 AM – 5:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form">
              <h3>Send a Message</h3>
              {status === 'ok' && (
                <div className="form-msg ok">
                  ✓ Thank you! Your message has been sent. We will get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Your phone"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your email"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Subject"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Your message"
                  />
                </div>
                <button type="submit" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section bg-tint" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="map-wrap">
            <iframe
              title="Rashtriya Nursing School Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=79.0%2C19.8%2C79.5%2C20.2&amp;layer=mapnik&amp;marker=20.0%2C79.25"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
