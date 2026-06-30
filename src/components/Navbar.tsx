export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-4xl mx-auto px-8 py-4 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">
          &lt;MOAAD /&gt;
        </span>
        <div className="flex gap-6">
          <a href="/" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Home</a>
          <a href="/about" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">About</a>
        </div>
      </div>
    </nav>
  )
}