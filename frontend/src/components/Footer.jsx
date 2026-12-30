export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex gap-6">
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="https://github.com/muskan-singh17/revenuesense">GitHub</a>
      </div>
      <div className="flex gap-3">
        {['in', 'X', 'gh'].map((icon) => (
          <span key={icon} className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm">{icon}</span>
        ))}
      </div>
      <p>© 2027 RevenueSense</p>
    </footer>
  )
}