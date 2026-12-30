import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

const features = [
  ['Upload Data', 'Add your sales CSV file'],
  ['View Forecast', 'See the next 30 to 60 days'],
  ['AI Explanation', 'Gemini explains in plain words'],
]

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Hero />
      <section className="grid gap-6 md:grid-cols-3 px-6 py-12 max-w-6xl mx-auto">
        {features.map(([title, text]) => (
          <Card key={title} title={title} description={text} />
        ))}
      </section>
      <Footer />
    </BrowserRouter>
  )
}