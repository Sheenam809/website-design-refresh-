import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { GALLERY } from '../data/site'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A glimpse into life at Rashtriya Nursing School"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {GALLERY.map((item, i) => (
              <div
                className="gallery-item"
                key={i}
                onClick={() => setLightbox(item)}
              >
                <img src={item.src} alt={item.cap} />
                <div className="cap">{item.cap}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <span className="lightbox-close">✕</span>
          <img src={lightbox.src} alt={lightbox.cap} className="lightbox-img" />
          <p className="lightbox-caption">{lightbox.cap}</p>
        </div>
      )}
    </>
  )
}
