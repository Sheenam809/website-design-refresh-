import { useParams, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { TEACHING_FACULTY, NON_TEACHING_FACULTY } from '../data/site'

export default function FacultyCategory() {
  const { category } = useParams()
  const isTeaching = category === 'teaching'
  const isNonTeaching = category === 'non-teaching'

  if (!isTeaching && !isNonTeaching) {
    return (
      <>
        <PageHeader title="Category Not Found" breadcrumbs={[{ label: 'Faculty', path: '/faculty' }, { label: 'Not Found' }]} />
        <section className="section">
          <div className="container" style={{ textAlign: 'center' }}>
            <p>This faculty category does not exist.</p>
            <Link to="/faculty" className="btn btn-accent" style={{ marginTop: '20px' }}>← Back to Faculty</Link>
          </div>
        </section>
      </>
    )
  }

  const list = isTeaching ? TEACHING_FACULTY : NON_TEACHING_FACULTY
  const title = isTeaching ? 'Teaching Faculty' : 'Non-Teaching Faculty'

  return (
    <>
      <PageHeader
        title={title}
        subtitle={
          isTeaching
            ? 'Qualified and experienced nursing educators with clinical expertise'
            : 'Dedicated administrative and support staff'
        }
        breadcrumbs={[
          { label: 'Faculty', path: '/faculty' },
          { label: title },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="faculty-grid">
            {list.map((m) => (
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
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/faculty" className="btn btn-outline" style={{ color: 'var(--primary-dark)', borderColor: 'var(--primary)' }}>
              ← Back to Faculty
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
