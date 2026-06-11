import React from 'react'
import { motion } from 'framer-motion'
import * as Constants from '../../data/constants.js'

export default function UIContent() {
  return (
    <div className="w-full text-white selection:bg-blue-500/30">
      {/* Hero Section */}
      <section id="hero" className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10 text-center space-y-8 px-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-6 py-2 rounded-full bg-white/5 border border-blue-500/30"
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-blue-300">Est. 1998 • IIT Bombay</span>
          </motion.div>

          <h1 className="text-[8vw] md:text-[10vw] font-black leading-none">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400">
              Techfest
            </span>
            <span className="text-blue-500">.</span>
          </h1>
          
          <p className="text-xl md:text-2xl font-light tracking-[0.3em] uppercase text-blue-200/90">
            Asia's Largest Science & Technology Festival
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex gap-4 justify-center"
          >
            <button 
              onClick={() => {
                const el = document.getElementById('robowars');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-bold tracking-widest uppercase hover:from-blue-500 hover:to-cyan-500 transition-all hover:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              Explore Robowars
            </button>
            <a 
              href="https://techfest.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/20 rounded-full font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all"
            >
              Visit Portal
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-blue-300/70">Scroll to Explore</p>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
        </motion.div>
      </section>

      {/* Lectures Section */}
      <section id="lectures" className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl text-center space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Distinguished <span className="text-blue-400">Lectures</span></h2>
            <p className="text-blue-200/60 max-w-2xl mx-auto text-lg">
              Featuring Nobel Laureates, Heads of State, and Pioneering Innovators from around the globe.
            </p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {Constants.DISTINGUISHED_GUESTS.map((guest, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-white/5 to-white/0 border border-white/10 text-sm font-medium text-blue-100/90 hover:text-white hover:border-blue-400/60 hover:bg-white/10 transition-all cursor-default"
              >
                {guest}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Robowars Section */}
      <section id="robowars" className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                International <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Robowars</span>
              </h2>
              <p className="text-xl text-blue-100/70 font-light leading-relaxed">
                The grandest spectacle of sparks and steel. Asia's biggest combat robotics arena with <span className="text-white font-semibold">20,000+ spectators</span>.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-4xl md:text-5xl font-black text-white">{Constants.ROBOWARS_STATS.prize}</div>
                  <div className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mt-2">Prize Pool</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-black text-white">{Constants.ROBOWARS_STATS.audience}</div>
                  <div className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mt-2">Live Audience</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {Constants.ROBOWARS_STATS.categories.map((cat, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-blue-500/5 border border-white/10 flex flex-col items-center justify-center hover:border-blue-500/40 hover:bg-white/10 transition-all shadow-[0_0_30px_rgba(59,130,246,0.1)]"
                >
                  <span className="text-3xl font-black text-blue-300 mb-2">{cat}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Weight Class</span>
                </motion.div>
              ))}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/40 flex flex-col items-center justify-center col-span-2">
                <span className="text-3xl font-black text-white mb-2">Jio TV</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-200">Official Broadcast Partner</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Arena / Competitions Section */}
      <section id="summit" className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-7xl">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4"
            >
              The Global <span className="text-blue-400">Arena</span>
            </motion.h2>
            <p className="text-blue-200/40 tracking-[0.4em] uppercase text-sm">35,000+ Participants • 20+ Countries</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Constants.COMPETITION_GENRES.map((genre, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <h3 className="text-lg font-bold text-blue-400 uppercase tracking-[0.25em] pb-4 mb-4 border-b border-blue-500/20">{genre.title}</h3>
                <ul className="space-y-3">
                  {genre.items.map((item, j) => (
                    <li key={j} className="text-blue-100/70 hover:text-white transition-colors cursor-default flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclave (Ed-Conclave) Section */}
      <section id="conclave" className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
              Virtual <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Ed-Conclave</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
            <p className="text-xl text-blue-100/70 font-light leading-relaxed">
              Guiding freshly JEE qualified students to make informed decisions. Reaching <span className="text-white font-semibold">50,000+ students annually</span>.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/5 to-blue-500/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold mb-8 uppercase tracking-[0.2em]">Keynote Sessions</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {Constants.ED_CONCLAVE_SPEAKERS.slice(0, 4).map((speaker, i) => (
                <div key={i} className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 hover:border-blue-400/40 hover:bg-blue-500/10 transition-all">
                  <p className="text-xs font-bold text-blue-300 uppercase tracking-[0.2em]">{speaker}</p>
                </div>
              ))}
            </div>

            <p className="text-blue-100/60 leading-relaxed text-sm">
              Deans and HODs from IIT Bombay, IIT Delhi, IIT Madras, and IIT Kharagpur share insights on engineering careers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-7xl">
          <h2 className="text-4xl md:text-6xl font-black mb-16 uppercase tracking-tighter text-center">
            Global <span className="text-blue-400">Associates</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Constants.PARTNER_SECTORS.map((sector, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.35em] border-b border-blue-500/30 pb-4">{sector.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {sector.items.map((item, j) => (
                    <span key={j} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-medium text-blue-100/70 hover:text-white hover:border-blue-500/40 transition-colors cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section id="initiatives" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-7xl">
          <h2 className="text-4xl md:text-6xl font-black mb-16 uppercase tracking-tighter text-center">
            Social <span className="text-blue-400">Initiatives</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Constants.SOCIAL_INITIATIVES.map((initiative, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                className="p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-blue-500/30 hover:bg-white/5 transition-all shadow-[0_0_30px_rgba(59,130,246,0.08)]"
              >
                <h3 className="text-2xl font-black mb-4 text-blue-300 uppercase tracking-[0.25em]">{initiative.name}</h3>
                <p className="text-blue-100/70 leading-relaxed">{initiative.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <section className="h-screen flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-10 max-w-3xl"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
            Join the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400">Legacy.</span>
          </h2>
          
          <a 
            href="https://techfest.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-12 py-6 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-bold text-xl hover:from-blue-500 hover:to-cyan-500 transition-all hover:scale-105 shadow-[0_0_50px_rgba(37,99,235,0.4)] uppercase tracking-[0.3em]"
          >
            Visit Official Portal
          </a>
        </motion.div>
        
        <footer className="absolute bottom-10 w-full flex flex-col items-center gap-4">
          <div className="text-blue-100/20 text-[11px] tracking-[0.4em] uppercase">
            Techfest IIT Bombay • Official 3D Experience
          </div>
        </footer>
      </section>
    </div>
  )
}
