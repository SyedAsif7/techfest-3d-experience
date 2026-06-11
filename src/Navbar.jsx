import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { name: 'Lectures', id: 'lectures' },
    { name: 'Robowars', id: 'robowars' },
    { name: 'Summit', id: 'summit' },
    { name: 'Conclave', id: 'conclave' },
    { name: 'Partners', id: 'partners' },
    { name: 'Initiatives', id: 'initiatives' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-6 flex justify-between items-center mix-blend-difference">
      {/* Logo - Scroll to Top */}
      <button 
        onClick={() => scrollToSection('hero')}
        className="text-2xl md:text-3xl font-black tracking-tighter hover:text-blue-400 transition-colors cursor-pointer"
      >
        TECHFEST.<span className="text-blue-500">IITB</span>
      </button>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button 
            key={item.name} 
            onClick={() => scrollToSection(item.id)}
            className="text-xs font-bold tracking-[0.3em] uppercase hover:text-blue-400 transition-colors"
          >
            {item.name}
          </button>
        ))}

        <a 
          href="https://techfest.org" 
          target="_blank" 
          rel="noopener noreferrer"
          className="ml-8 px-8 py-3 border border-white/20 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:border-transparent transition-all"
        >
          Portal
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden text-white p-2" 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-slate-950/95 backdrop-blur-2xl z-50 flex flex-col items-center justify-center gap-8">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-white p-2"
          >
            <X size={24} />
          </button>
          
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-3xl font-black tracking-tighter mb-8"
          >
            TECHFEST.<span className="text-blue-500">IITB</span>
          </button>

          <div className="flex flex-col items-center gap-6">
            {navItems.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.id)}
                className="text-lg font-bold uppercase tracking-[0.2em] hover:text-blue-400 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>

          <a 
            href="https://techfest.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-12 px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-sm font-bold uppercase tracking-[0.3em] hover:from-blue-500 hover:to-cyan-500 transition-all"
          >
            Visit Official Portal
          </a>
        </div>
      )}
    </nav>
  )
}
