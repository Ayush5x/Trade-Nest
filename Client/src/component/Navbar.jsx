import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../auth'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()

  const navLinks = [
    { name: 'Home', href: '/' },
   { name: 'Courses', href: '/courses' },
    { name: 'Research', href: '/research' },
    { name: 'Trading Journal', href: '/journal' },
    { name: 'Tools', href: '/tools' },
    { name: 'About', href: '/#about' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/contact' },
    ...(user ? [{ name: 'My Courses', href: '/my-courses' }] : []),
    ...(user?.role === 'admin' ? [{ name: 'Admin', href: '/admin' }] : []),
  ]

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 bg-[#080B15]/95 backdrop-blur-xl border-b border-white/10 ticker-enter">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <a
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center p-1.5">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M18 20 H38 C45 20 49 24 52 29 L41 46 C38 39 32 37 23 37 C19 37 18 34 18 29 Z"
                  fill="#D91038"
                />
                <path
                  d="M82 20 H61 C49 20 43 31 41 45 L41 72 C41 79 46 85 50 88 C54 85 59 79 59 72 L59 47 C59 40 64 37 74 37 C80 37 82 34 82 29 Z"
                  fill="#D91038"
                />
              </svg>
            </div>

            <div>
              <div className="font-serif font-bold text-xl text-white">
                Trade<span className="text-[#D6B43F]">Nest</span>
              </div>
              <div className="text-[10px] tracking-[2px] uppercase text-gray-400">
                Trading Academy • Pune
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
            {navLinks.map((link) => (
            <a
                key={link.name}
                href={link.href}
              className="relative whitespace-nowrap transition-colors duration-300 hover:-translate-y-0.5 hover:text-[#D6B43F]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Login Button */}
            {user ? (
              <button onClick={() => { closeMenu(); logout() }} className="rounded-xl border border-[#D6B43F]/50 px-4 py-2.5 text-sm font-semibold text-[#E4C342]">Logout</button>
            ) : (
            <a
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl
              border border-[#D6B43F]/50 bg-white/5
              px-3 py-2.5 sm:px-4 sm:py-3
              text-sm font-semibold text-[#E4C342]
              transition-all duration-300
              hover:bg-[#D6B43F]/10 hover:border-[#D6B43F]
              hover:text-white"
            >
              <i className="fa-regular fa-user text-xs"></i>
              Login
            </a>
            )}

            {/* Consultation Button */}
            
              <Link
                to="/consultation"
                onClick={closeMenu}
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-[#E4C342] to-[#B89525] px-4 py-3 text-sm font-bold text-[#090C16] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D6B43F]/20"
              >
                Book Free Consultation
              </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              className="lg:hidden rounded-xl border border-[#D6B43F]/40 p-2.5 text-[#D6B43F] transition duration-200 hover:rotate-3 hover:bg-[#D6B43F]/10"
            >
              <i
                className={`fa-solid ${
                  isOpen ? 'fa-xmark' : 'fa-bars'
                } text-lg`}
              ></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-[#0D1220] border-t border-[#D6B43F]/20 px-4 pt-3 pb-6 space-y-2 animate-menu-enter">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 text-gray-300
              transition-all hover:bg-[#D6B43F]/10 hover:text-[#D6B43F]"
            >
              {link.name}
            </a>
          ))}

          {user ? (
            <button onClick={() => { closeMenu(); logout() }} className="rounded-xl border border-[#D6B43F]/50 px-4 py-2.5 text-sm font-semibold text-[#E4C342]">Logout</button>
          ) : (
          <a
            href="/login"
            onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl
            border border-[#D6B43F]/50 py-3 font-semibold text-[#E4C342]"
          >
            <i className="fa-regular fa-user"></i>
            Login
          </a>
          )}

          
            <Link
              to="/consultation"
              onClick={closeMenu}
              className="block rounded-xl bg-linear-to-r from-[#E4C342] to-[#B89525] py-3 text-center font-bold text-[#090C16]"
            >
              Book Free Consultation
            </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar

