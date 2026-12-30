import { useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  ['Home', '/'],
  ['Dashboard', '/dashboard'],
  ['About', '/about'],
  ['Login', '/login'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">RevenueSense</Link>

        <div className="hidden md:flex gap-6">
          {links.map(([name, path]) => (
            <Link key={path} to={path} className="hover:text-teal-300">{name}</Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center">M</span>
          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-3 pt-4">
          {links.map(([name, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}>{name}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}