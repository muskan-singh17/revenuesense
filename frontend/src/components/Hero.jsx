import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="bg-slate-100 text-center px-6 py-16">
      <h1 className="text-3xl md:text-5xl font-bold text-slate-900">
        Forecast your sales with confidence
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Upload sales data and get a 30 to 60 day forecast
      </p>
      <Link to="/login" className="inline-block mt-8 bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700">
        Get Started
      </Link>
    </section>
  )
}