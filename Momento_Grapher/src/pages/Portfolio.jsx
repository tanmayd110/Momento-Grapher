import { useEffect, useReducer } from 'react'
import portfolioStories from './PortfolioData'
import './Portfolio.css'

function carouselReducer(state, action) {
  const storyCount = portfolioStories.length
  let step
  let activeIndex

  if (action.type === 'select') {
    const forwardSteps = (action.index - state.activeIndex + storyCount) % storyCount
    step = forwardSteps > storyCount / 2 ? forwardSteps - storyCount : forwardSteps
    activeIndex = action.index
  } else {
    step = action.direction
    activeIndex = (state.activeIndex + step + storyCount) % storyCount
  }

  return {
    activeIndex,
    rotation: state.rotation - (step * 360) / storyCount,
  }
}

function Portfolio() {
  const [{ activeIndex, rotation }, dispatch] = useReducer(carouselReducer, {
    activeIndex: 0,
    rotation: 0,
  })
  const activeStory = portfolioStories[activeIndex]

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      dispatch({ type: 'step', direction: 1 })
    }, 2000)

    return () => window.clearInterval(intervalId)
  }, [])

  const changeStory = (direction) => {
    dispatch({ type: 'step', direction })
  }

  return (
    <section className="portfolio-showcase" aria-label="Wedding photography portfolio">
      <div className="portfolio-stage" role="region" aria-roledescription="carousel">
        <div
          className="portfolio-track"
          style={{ '--active-rotation': `${rotation}deg` }}
        >
          {portfolioStories.map((story, index) => {
            const rawOffset = (index - activeIndex + portfolioStories.length) % portfolioStories.length
            const offset =
              rawOffset > portfolioStories.length / 2 ? rawOffset - portfolioStories.length : rawOffset
            const position = offset === 0 ? 'current' : Math.abs(offset) === 1 ? (offset < 0 ? 'previous' : 'next') : 'hidden'

            return (
              <div
                className="portfolio-item"
                key={story.slug}
                style={{ '--slide-angle': `${index * 360 / portfolioStories.length}deg` }}
              >
                <a
                  className={`portfolio-card portfolio-card--${position}`}
                  href={`/portfolio/${story.slug}`}
                  aria-label={`See ${story.couple}'s wedding in ${story.location}`}
                  aria-current={offset === 0 ? 'true' : undefined}
                  tabIndex={Math.abs(offset) > 1 ? -1 : 0}
                >
                  <img src={story.image} alt={story.alt} />
                </a>
              </div>
            )
          })}
        </div>
      </div>

      <div className="portfolio-feature">
        <button
          className="portfolio-arrow"
          type="button"
          aria-label="Previous portfolio story"
          onClick={() => changeStory(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5m7 7-7-7 7-7" />
          </svg>
        </button>

        <div className="portfolio-caption" aria-live="polite">
          <h2>{activeStory.location}</h2>
          <a href={`/portfolio/${activeStory.slug}`}>
            {activeStory.couple} · See the wedding
          </a>
        </div>

        <button
          className="portfolio-arrow"
          type="button"
          aria-label="Next portfolio story"
          onClick={() => changeStory(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </button>
      </div>

      <nav className="portfolio-locations" aria-label="Choose a wedding story">
        {portfolioStories.map((story, index) => (
          <button
            className={index === activeIndex ? 'active' : ''}
            key={story.slug}
            type="button"
            aria-pressed={index === activeIndex}
            onClick={() => dispatch({ type: 'select', index })}
          >
            {story.location}
          </button>
        ))}
      </nav>
    </section>
  )
}

export default Portfolio
