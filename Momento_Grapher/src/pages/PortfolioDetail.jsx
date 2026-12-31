import portfolioStories from './PortfolioData'
import Navbar from '../components/Navbar'
import './PortfolioDetail.css'

function getGalleryRows(images) {
  const rows = []
  let imageIndex = 0
  let rowIndex = 0

  while (imageIndex < images.length) {
    const rowSize = rowIndex % 2 === 0 ? 1 : 2
    const rowImages = images.slice(imageIndex, imageIndex + rowSize)
    rows.push(rowImages)
    imageIndex += rowImages.length
    rowIndex += 1
  }

  return rows
}

function PortfolioDetail({ slug }) {
  const story = portfolioStories.find((item) => item.slug === slug)

  if (!story) {
    return (
      <>
        <Navbar homePath="/" showBrandName showBrandByline showNavLinks={false} />
        <main className="portfolio-detail portfolio-detail--not-found">
          <a className="portfolio-back-link" href="/#portfolio">
            ← Back to portfolio
          </a>
          <h1>Story not found</h1>
        </main>
      </>
    )
  }

  const galleryRows = getGalleryRows(story.gallery ?? [])

  return (
    <>
      <Navbar homePath="/" showBrandName showBrandByline showNavLinks={false} />
      <main className="portfolio-detail">
        <a className="portfolio-back-link" href="/#portfolio">
          ← Back to portfolio
        </a>
        <article>
          <img className="portfolio-detail-image" src={story.image} alt={story.alt} />
          <div className="portfolio-detail-copy">
            <p>{story.couple}</p>
            <h1>{story.location}</h1>
            <div className="portfolio-detail-divider" />
            <p className="portfolio-detail-description">{story.description}</p>
            <a className="portfolio-detail-return" href="/#portfolio">
              Explore more stories
            </a>
          </div>
        </article>
        {story.gallery?.length > 0 && (
          <section className="portfolio-detail-gallery" aria-label={`${story.couple}'s wedding gallery`}>
            <h2>More moments</h2>
            {galleryRows.map((row) => (
              <div
                className={`portfolio-detail-gallery-row portfolio-detail-gallery-row--${row.length === 1 ? 'single' : 'double'}`}
                key={row[0].src}
              >
                {row.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                ))}
              </div>
            ))}
          </section>
        )}
      </main>
    </>
  )
}

export default PortfolioDetail
