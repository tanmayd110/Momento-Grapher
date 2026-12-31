import { useEffect, useState } from 'react'
import './Home.css'

const slides = [
  {
    category: 'Weddings & celebrations',
    title: 'The moments you will want to relive.',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
    alt: 'A couple sharing a moment during their wedding',
  },
  {
    category: 'Portraits',
    title: 'A little piece of who you are.',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
    alt: 'A softly lit portrait',
  },
  {
    category: 'Life, as it happens',
    title: 'Beautifully honest. Entirely yours.',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=85',
    alt: 'A family sharing time together outdoors',
  },
]

function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = slides[activeSlide]

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 2000)

    return () => window.clearInterval(intervalId)
  }, [])

  const changeSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="home-carousel" aria-label="Featured photography">
      <div className="carousel-frame" role="region" aria-roledescription="carousel">
        <img className="carousel-image" src={slide.image} alt={slide.alt} />
        <div className="carousel-overlay" aria-hidden="true" />
        <div className="carousel-copy">
          <p className="carousel-category">{slide.category}</p>
          <h1>{slide.title}</h1>
        </div>
        <button
          className="carousel-arrow carousel-arrow-previous"
          type="button"
          aria-label="Previous slide"
          onClick={() => changeSlide(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          className="carousel-arrow carousel-arrow-next"
          type="button"
          aria-label="Next slide"
          onClick={() => changeSlide(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="carousel-footer">
        <div className="carousel-indicators" aria-label="Choose a slide">
          {slides.map((item, index) => (
            <button
              key={item.category}
              className={`carousel-indicator${index === activeSlide ? ' active' : ''}`}
              type="button"
              aria-label={`Show slide ${index + 1}: ${item.category}`}
              aria-pressed={index === activeSlide}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
        <span className="carousel-count">
          {String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
        <span className="visually-hidden" aria-live="polite">
          Slide {activeSlide + 1} of {slides.length}: {slide.category}
        </span>
      </div>
    </section>
  )
}

export default Home
