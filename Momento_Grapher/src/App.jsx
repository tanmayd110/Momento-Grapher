import PageSections from './components/PageSections'
import PortfolioDetail from './pages/PortfolioDetail'

function App() {
  const portfolioRoute = window.location.pathname.match(/^\/portfolio\/([^/]+)\/?$/)

  if (portfolioRoute) {
    return <PortfolioDetail slug={portfolioRoute[1]} />
  }

  return <PageSections />
}

export default App
