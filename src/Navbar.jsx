import React from 'react'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
      <div className="text-2xl font-black tracking-tighter">TECHFEST.IITB</div>
      <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em]">
        <a href="#" className="hover:text-blue-400 transition-colors">Lectures</a>
        <a href="#" className="hover:text-blue-400 transition-colors">Robowars</a>
        <a href="#" className="hover:text-blue-400 transition-colors">Summit</a>
        <a href="#" className="hover:text-blue-400 transition-colors">Conclave</a>
        <a href="#" className="hover:text-blue-400 transition-colors">Partners</a>
        <a href="#" className="hover:text-blue-400 transition-colors">Initiatives</a>
      </div>
      <div className="px-6 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all cursor-pointer">
        Portal
      </div>
    </nav>
  )
}
