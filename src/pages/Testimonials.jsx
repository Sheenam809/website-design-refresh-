import PageHeader from '../components/PageHeader'
import { TESTIMONIALS } from '../data/site'

export default function Testimonials() {
  return (
    <>
      <PageHeader
        title="Testimonials"
        subtitle="Hear from our alumni, students, and parents"
        breadcrumbs={[{ label: 'Testimonials' }]}
      />

      <section className="section">
        <div className="container">
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card" key={t.name}>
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
    </>
  )
}
