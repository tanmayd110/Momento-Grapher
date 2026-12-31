import aboutDetails from '../assets/about-details.png'
import aboutCelebration from '../assets/about-celebration.png'
import aboutTogether from '../assets/about-together.png'
import './About.css'

const stories = [
  {
    label: 'The little things',
    title: 'Beauty in every detail',
    quote:
      'From quiet rituals to grand celebrations, the smallest details can hold the biggest feelings.',
    image: aboutDetails,
    alt: 'A close-up of a wedding anklet ritual',
  },
  {
    label: 'The joyful moments',
    title: 'A celebration of your story',
    quote:
      'The best photographs feel like you: full of color, laughter, and the people you love.',
    image: aboutCelebration,
    alt: 'A bride laughing during a colorful wedding celebration',
    imageOnRight: true,
  },
  {
    label: 'The life you share',
    title: 'Together, always',
    quote:
      'We preserve the way it felt to be there, so your story can be lived again and again.',
    image: aboutTogether,
    alt: 'A couple walking together through a garden',
  },
]

function About() {
  return (
    <div className="about-page">
      {stories.map((story, index) => (
        <section
          className={`about-story${story.imageOnRight ? ' about-story--image-right' : ''}`}
          key={story.title}
          aria-labelledby={`about-story-title-${index}`}
        >
          <div className="about-story-image">
            <img src={story.image} alt={story.alt} />
          </div>
          <div className="about-story-content">
            <p className="about-story-label">{story.label}</p>
            {index === 0 ? (
              <h1 className="about-story-title" id={`about-story-title-${index}`}>
                {story.title}
              </h1>
            ) : (
              <h2 className="about-story-title" id={`about-story-title-${index}`}>
                {story.title}
              </h2>
            )}
            <blockquote className="about-story-quote">{story.quote}</blockquote>
          </div>
        </section>
      ))}
    </div>
  )
}

export default About
