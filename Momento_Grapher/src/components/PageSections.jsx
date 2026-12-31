import About from '../pages/About'
import ContactUs from '../pages/ContactUs'
import Home from '../pages/Home'
import Portfolio from '../pages/Portfolio'
import '../App.css'
import Navbar from './Navbar'

function PageSections() {
  return (
    <>
      <Navbar showBrandName showBrandByline />
      <main className="single-page-content">
        <section id="home" className="content-section home-section">
          <Home />
        </section>
        <section id="about" className="content-section">
          <About />
        </section>
        <section id="portfolio" className="content-section portfolio-section">
          <Portfolio />
        </section>
        <section id="contact" className="content-section contact-section">
          <ContactUs />
        </section>
      </main>
    </>
  )
}

export default PageSections
