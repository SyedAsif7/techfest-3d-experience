import React from 'react'
import { motion } from 'framer-motion'
import * as Constants from '../../data/constants.js'

export default function UIContent() {
  return (
    <div className="w-full text-white selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center space-y-4 px-6"
        >
          <h1 className="text-[10vw] font-black tracking-tighter leading-none uppercase mix-blend-difference">
            Techfest<span className="text-blue-500">.</span>
          </h1>
          <p className="text-lg md:text-xl font-medium tracking-[0.5em] uppercase text-blue-400/80">
            IIT Bombay
          </p>
          <p className="text-sm md:text-base font-light tracking-widest uppercase text-blue-100/40">
            Asia's Largest Science & Technology Festival
          </p>
        </motion.div>
        <div className="absolute bottom-10 animate-bounce">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
        </div>
      </section>

      {/* About Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-5xl font-bold leading-tight uppercase tracking-tighter">Asia's <br/>Largest <br/>Tech Fest.</h2>
            <div className="w-20 h-1 bg-blue-500" />
            <p className="text-blue-400 font-bold tracking-widest uppercase text-sm">Est. 1998 | IIT Bombay</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <p className="text-xl text-blue-100/60 leading-relaxed font-light">
              Started in 1998 to provide a platform for the Indian student community, Techfest has grown into a global phenomenon with a footfall of <span className="text-white font-bold">1.8 lakhs+</span>.
            </p>
            <div className="flex gap-4">
              <div className="px-4 py-2 border border-white/10 rounded-full text-xs font-bold tracking-widest uppercase bg-white/5">29 Years</div>
              <div className="px-4 py-2 border border-white/10 rounded-full text-xs font-bold tracking-widest uppercase bg-white/5">Global Reach</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Legacy Timeline Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-5xl">
          <h2 className="text-4xl font-black mb-16 uppercase tracking-tighter text-center">The Journey</h2>
          <div className="space-y-12">
            {Constants.TECHFEST_HISTORY.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 items-start border-l-2 border-blue-500/30 pl-8 relative"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                <div className="min-w-[120px]">
                  <span className="text-3xl font-black text-blue-500">{item.year}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold uppercase tracking-tight">{item.theme}</h3>
                  <p className="text-blue-100/50 leading-relaxed">{item.highlights}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Robowars Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">International <br/><span className="text-blue-500">Robowars.</span></h2>
              <p className="text-xl text-blue-100/60 font-light leading-relaxed">
                The grandest spectacle of sparks and steel. Asia's biggest combat robotics arena with 20,000+ spectators.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-black text-white">{Constants.ROBOWARS_STATS.prize}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-blue-500">Prize Pool</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">{Constants.ROBOWARS_STATS.audience}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-blue-500">Live Audience</div>
                </div>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {Constants.ROBOWARS_STATS.categories.map((cat, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.05 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center group hover:bg-blue-500/10 transition-all"
                >
                  <span className="text-2xl font-black text-blue-400 mb-1">{cat}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Weight Class</span>
                </motion.div>
              ))}
              <div className="p-6 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-white">Jio TV</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200">Official Broadcast</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Arena Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">The Global Arena</h2>
            <p className="text-blue-100/40 tracking-widest uppercase text-sm">35,000+ Participants | 20+ Countries</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Constants.COMPETITION_GENRES.map((genre, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-blue-500 border-b border-blue-500/30 pb-2 uppercase tracking-widest">{genre.title}</h3>
                <ul className="space-y-3">
                  {genre.items.map((item, j) => (
                    <li key={j} className="text-blue-100/70 hover:text-white transition-colors cursor-default flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">Cutting Edge <br/><span className="text-blue-500">Innovation.</span></h2>
              <p className="text-xl text-blue-100/60 font-light leading-relaxed">
                International Exhibitions serve as a platform for 30+ countries to showcase advancements in robotics, AI, and aerospace.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {Constants.EXHIBITION_HIGHLIGHTS.map((h, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -5 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <h4 className="font-bold text-blue-400">{h.name}</h4>
                    <p className="text-xs text-blue-100/40">{h.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, rotateY: 20 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              className="bg-gradient-to-br from-blue-600/20 to-transparent p-12 rounded-[3rem] border border-white/10 backdrop-blur-xl"
            >
              <h3 className="text-3xl font-bold mb-6 uppercase tracking-tight">TechExpo 2025</h3>
              <p className="text-blue-100/70 mb-8 leading-relaxed">
                A specialized pavilion focusing on early-stage commercial tech ventures. Hosted 20+ startups like Altered Security, Exzone, and Renaissance.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Startups", "Enterprise Security", "Automation"].map(t => (
                  <span key={t} className="px-3 py-1 rounded-full bg-blue-500/20 text-[10px] font-bold uppercase tracking-widest border border-blue-500/30">{t}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Entertainment Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Technoholix</h2>
            <p className="text-blue-100/60 leading-relaxed font-light">
              The techno-cultural intersection. 3D mapping, pyrotechnics, and global headliners.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {Constants.TECHNOHOLIX_HIGHLIGHTS.map((h, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4 group hover:bg-white/10 transition-all">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <h4 className="font-bold text-white uppercase tracking-tight">{h.name}</h4>
                    <p className="text-xs text-blue-100/40">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Ozone Zone</h2>
            <p className="text-blue-100/60 leading-relaxed font-light">
              On-the-spot amusement. Bringing world-first technical gadgetry to India.
            </p>
            <div className="flex flex-wrap gap-3">
              {Constants.OZONE_TECH.map((t, i) => (
                <div key={i} className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                  {t.name} <span className="text-blue-500/50 text-[10px]">{t.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Impact Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl">
          <h2 className="text-4xl font-black mb-12 uppercase tracking-tighter text-center">Social Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Constants.SOCIAL_INITIATIVES.map((initiative, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <h3 className="text-2xl font-black mb-4 text-blue-400 uppercase tracking-tighter">{initiative.name}</h3>
                <p className="text-blue-100/60 leading-relaxed">{initiative.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Summit Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl">
          <h2 className="text-4xl font-black mb-12 uppercase tracking-tighter text-center">International Summit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Constants.SUMMIT_TRACKS.map((track, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600/10 to-transparent border border-white/5 hover:border-blue-500/30 transition-all"
              >
                <h3 className="text-2xl font-black mb-4 text-blue-400 uppercase tracking-tighter">{track.title}</h3>
                <p className="text-blue-100/60 leading-relaxed font-light">{track.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ed-Conclave Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-none">Virtual <br/>Ed-Conclave.</h2>
            <div className="w-20 h-1 bg-blue-500" />
            <p className="text-xl text-blue-100/60 font-light leading-relaxed">
              Helping freshly JEE qualified students make informed decisions with an annual reach of <span className="text-white font-bold">50,000+</span>.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {Constants.ED_CONCLAVE_SPEAKERS.slice(0, 4).map((speaker, i) => (
                <div key={i} className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-tighter">{speaker}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-12 rounded-[3rem] backdrop-blur-xl">
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight">Keynote Sessions</h3>
            <p className="text-blue-100/60 mb-8 leading-relaxed">
              Keynote sessions followed by Q&A with Deans and HODs from prominent IITs including IIT Bombay, Delhi, Madras, and Kharagpur.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-6xl">
          <h2 className="text-4xl font-black mb-16 uppercase tracking-tighter text-center">Global Associates & Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Constants.PARTNER_SECTORS.map((sector, i) => (
              <div key={i} className="space-y-6">
                <h3 className="text-xs font-bold text-blue-500 uppercase tracking-[0.3em] border-b border-blue-500/20 pb-4">{sector.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {sector.items.map((item, j) => (
                    <span key={j} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-medium text-blue-100/60 hover:text-white transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center space-y-12">
          <h2 className="text-4xl font-black uppercase tracking-tighter">Student Led. Professionally Executed.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "24", label: "Core Committee" },
              { val: "800+", label: "Coordinators" },
              { val: "2500+", label: "Ambassadors" },
              { val: "29", label: "Years of Legacy" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-4xl font-black text-blue-500">{stat.val}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-blue-100/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <section className="h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="space-y-8 max-w-2xl">
          <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">Join the <br/><span className="text-blue-500">Legacy.</span></h2>
          <button className="px-12 py-5 bg-blue-600 rounded-full font-bold text-lg hover:bg-blue-500 transition-all hover:scale-105 shadow-[0_0_40px_rgba(37,99,235,0.3)] uppercase tracking-widest">
            Register Now
          </button>
        </div>
        <footer className="absolute bottom-10 w-full flex flex-col items-center gap-4">
          <div className="text-blue-100/20 text-[10px] tracking-[1em] uppercase">
            Techfest IIT Bombay • Official Portal
          </div>
        </footer>
      </section>
    </div>
  )
}
