import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-900 via-gray-900 to-cyan-900 text-white shadow-lg backdrop-blur-md glassy animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight transition-transform duration-300 hover:scale-105"
            >
              CMLRE
            </Link>
            <div className="ml-8 flex items-baseline space-x-4">
              {[
                { href: "/", label: "Home" },
                { href: "/oceanography", label: "Oceanography" },
                { href: "/biodiversity", label: "Biodiversity" },
                { href: "/tools", label: "AI Tools" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 rounded-md text-base font-semibold transition-all duration-200 hover:bg-white/10 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  {item.label}
                  <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400 rounded transition-all duration-300 group-hover:w-3/4"></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}