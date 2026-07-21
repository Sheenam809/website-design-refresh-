import PageHeader from '../components/PageHeader'
import { CAMPUS_LIFE } from '../data/site'

export default function CampusLife() {
  return (
    <>
      <PageHeader
        title="Campus Life"
        subtitle="A vibrant community of learning, growth, and memorable experiences"
        breadcrumbs={[{ label: 'Campus Life' }]}
      />

      <section className="section">
        <div className="container">
          <div className="campus-intro">
            <p>
              Life at Rashtriya Nursing School goes far beyond the classroom. Our campus
              is a vibrant community where students grow academically, socially, and
              personally. From cultural festivals and sports meets to community outreach
              and seminars, there is always something happening.
            </p>
          </div>
          <div className="campus-grid-2x2">
            {CAMPUS_LIFE.map((item) => (
              <div className="campus-card-modern" key={item.title}>
                <div className="campus-card-image">
                  <img src={item.image} alt={item.title} />
                  <div className="campus-card-overlay" />
                </div>
                <div className="campus-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <a href="#" className="campus-view-more">View More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="container">
          <div className="campus-features">
            <div className="campus-feature">
              <div className="cf-icon">🎓</div>
              <h3>Academic Excellence</h3>
              <p>Rigorous curriculum combined with practical clinical training.</p>
            </div>
            <div className="campus-feature">
              <div className="cf-icon">🎭</div>
              <h3>Cultural Activities</h3>
              <p>Annual festivals, Nurses Day celebrations, and talent showcases.</p>
            </div>
            <div className="campus-feature">
              <div className="cf-icon">🏃</div>
              <h3>Sports &amp; Fitness</h3>
              <p>Annual sports meet and regular outdoor activities for students.</p>
            </div>
            <div className="campus-feature">
              <div className="cf-icon">🤝</div>
              <h3>Community Service</h3>
              <p>Health camps, awareness drives, and community health programs.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
