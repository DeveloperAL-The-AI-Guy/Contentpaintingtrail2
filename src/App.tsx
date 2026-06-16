import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Hexagon, Circle, Square, Infinity } from 'lucide-react';

const PaperTexture = () => (
  <div 
    className="fixed inset-0 opacity-[0.06] pointer-events-none mix-blend-multiply z-50" 
    style={{
      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'
    }}
  />
);

const DecorativeDivider = () => (
  <div className="flex items-center justify-center w-full my-12 relative">
    <div className="h-[2px] w-full bg-[#1A1A18] relative">
      <div className="absolute inset-0 bg-[#00E5FF] blur-[4px] opacity-20"></div>
    </div>
    <div className="absolute bg-[#EAE6DF] px-4 flex items-center gap-2">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Hexagon size={16} className="text-[#1A1A18]" strokeWidth={1} />
        <div className="absolute inset-0 text-[#00E5FF] blur-[3px] opacity-50"><Hexagon size={16} strokeWidth={1} /></div>
      </motion.div>
    </div>
  </div>
);

const OrbitalDiagram = () => (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none mix-blend-color-burn">
    <motion.div 
      animate={{ rotate: 360 }} 
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      className="w-96 h-96 rounded-full border border-[#1A1A18] border-dashed flex items-center justify-center"
    >
      <div className="w-64 h-64 rounded-full border border-[#1A1A18] flex items-center justify-center relative">
        <motion.div 
           className="w-2 h-2 rounded-full absolute -top-1 bg-[#1A1A18]"
           animate={{ boxShadow: ["0 0 0px #00E5FF", "0 0 10px #00E5FF", "0 0 0px #00E5FF"] }}
           transition={{ duration: 3, repeat: Infinity }}
        />
        <div className="w-32 h-32 rounded-full border border-[#1A1A18]" />
      </div>
    </motion.div>
  </div>
);

const HoverGlowButton = ({ children }: { children: React.ReactNode }) => (
  <motion.button 
    className="group relative px-8 py-3 border border-[#1A1A18] font-display uppercase tracking-widest text-sm overflow-hidden bg-[#EAE6DF]"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="absolute inset-0 bg-[#1A1A18] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
    <div className="absolute inset-0 bg-[#00E5FF]/20 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out blur-md" />
    <span className="relative z-10 group-hover:text-[#EAE6DF] transition-colors duration-300">
      {children}
    </span>
    {/* Tech corners */}
    <div className="absolute top-0 left-0 w-1 h-1 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute top-0 right-0 w-1 h-1 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 left-0 w-1 h-1 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 right-0 w-1 h-1 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
  </motion.button>
);

export default function App() {
  return (
    <div className="min-h-screen font-serif bg-[#EAE6DF] text-[#1A1A18] selection:bg-[#00E5FF] selection:text-[#1A1A18]">
      <PaperTexture />
      
      {/* Symmetrical framing borders */}
      <div className="fixed inset-4 border-[3px] border-[#1A1A18] pointer-events-none z-40 hidden md:block">
        <div className="absolute inset-[3px] border border-[#1A1A18]" />
        {/* Glow corners */}
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#EAE6DF] border border-[#1A1A18] shadow-[0_0_8px_#00E5FF] mix-blend-screen" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#EAE6DF] border border-[#1A1A18] shadow-[0_0_8px_#00E5FF] mix-blend-screen" />
        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-[#EAE6DF] border border-[#1A1A18] shadow-[0_0_8px_#00E5FF] mix-blend-screen" />
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#EAE6DF] border border-[#1A1A18] shadow-[0_0_8px_#00E5FF] mix-blend-screen" />
      </div>

      <main className="max-w-3xl mx-auto px-6 py-20 relative z-10 text-center">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex flex-col justify-center items-center">
          <OrbitalDiagram />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative bg-[#EAE6DF]/80 backdrop-blur-sm p-8"
          >
            <div className="text-xs font-mono tracking-[0.3em] mb-6 text-[#1A1A18]/60 flex items-center justify-center gap-4">
              <span>EST. 1905</span>
              <span className="w-1 h-1 rounded-full bg-[#00E5FF] shadow-[0_0_5px_#00E5FF] animate-pulse" />
              <span>SYS. ACTIVE</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight mb-4 leading-tight">
              Luminous Prairie
              <span className="block italic font-normal text-4xl md:text-6xl mt-2 relative">
                Reiki Practice
                <div className="absolute -right-8 top-0 text-[#00E5FF] opacity-30 blur-[2px]">✦</div>
              </span>
            </h1>
            
            <p className="mt-8 text-lg md:text-xl font-serif max-w-xl mx-auto leading-relaxed border-t border-b border-[#1A1A18] py-6">
              A precise synthesis of ancient somatic calibration and emerging energetic frequencies. Restoring harmonic resonance since the foundational era.
            </p>
          </motion.div>
        </section>

        <DecorativeDivider />

        {/* Introduction */}
        <section className="grid md:grid-cols-2 gap-12 text-left items-center py-12">
          <div className="border border-[#1A1A18] p-2 relative group">
            <div className="border border-[#1A1A18] p-6 h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(26,26,24,0.03)_10px,rgba(26,26,24,0.03)_11px)]">
               <h2 className="font-display text-2xl uppercase tracking-wider mb-4">The Discipline</h2>
               <p className="mb-4">Our methodology observes the strict limitations of physical presence while acknowledging vast, invisible architectures of healing.</p>
               <p>We invite citizens seeking calm alignment to partake in sessions designed to re-sequence scattered energies into coherent states.</p>
               <div className="mt-8 font-mono text-xs flex justify-between border-t border-[#1A1A18]/20 pt-4">
                 <span>VOL. 01</span>
                 <span className="text-[#00E5FF] flex items-center gap-1">
                   <Circle size={10} className="fill-[#00E5FF] animate-pulse" />
                   OPTIMAL
                 </span>
               </div>
            </div>
            {/* Tech Corners */}
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#1A1A18]" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#1A1A18]" />
          </div>

          <div className="space-y-6">
             <h3 className="font-display text-3xl italic">Civic Wellness for the New Epoch</h3>
             <p className="first-letter:text-5xl first-letter:font-display first-letter:mr-3 first-letter:float-left first-line:uppercase first-line:tracking-widest">
               We operate at the intersection of historical prairie resilience and subtle, unseen intelligences. Our practitioners are calibrated instruments, trained to identify blockages in your personal energy grids and apply gentle, non-invasive corrections. No medical interventions are utilized; only the pure transfer of harmonic balance.
             </p>
          </div>
        </section>

        <DecorativeDivider />

        {/* Offerings */}
        <section className="py-12">
          <h2 className="font-display text-4xl mb-12 uppercase tracking-wide">Available Modalities</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Standard Clearing",
                desc: "A baseline recalibration of the seven primary nodes. Suitable for acute fatigue or atmospheric distress.",
                data: "SEQ: 110.4"
              },
              {
                title: "Deep Resonance",
                desc: "Prolonged exposure to focused intentionality. Designed for chronic static and somatic echoes.",
                data: "SEQ: 405.9"
              },
              {
                title: "Remote Transfer",
                desc: "Non-local energetic transmission utilizing entangled harmonic principles. Available across distances.",
                data: "SEQ: 899.2"
              }
            ].map((service, i) => (
              <div key={i} className="border-t-2 border-b-2 border-[#1A1A18] py-6 px-4 hover:bg-[#1A1A18]/5 transition-colors relative group">
                <div className="text-sm font-mono mb-4 text-[#1A1A18]/50 flex justify-between">
                  <span>MODALITY {(i+1).toString().padStart(2, '0')}</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#00E5FF] transition-opacity">{service.data}</span>
                </div>
                <h3 className="font-display text-xl uppercase mb-3">{service.title}</h3>
                <p className="text-sm">{service.desc}</p>
                {/* Hover line glow */}
                <div className="absolute bottom-[-2px] left-0 h-[2px] w-0 bg-[#00E5FF] group-hover:w-full transition-all duration-700 shadow-[0_0_10px_#00E5FF]" />
              </div>
            ))}
          </div>
        </section>

        <DecorativeDivider />

        {/* Appointment */}
        <section className="py-12 pb-24">
          <div className="border border-[#1A1A18] p-12 max-w-2xl mx-auto relative bg-[#f9f7f3]">
            <div className="absolute inset-0 border-[4px] border-double border-[#1A1A18] m-2" />
            
            <div className="relative z-10">
              <h2 className="font-display text-3xl mb-2">Request a Sitting</h2>
              <p className="text-sm mb-8 font-mono uppercase tracking-widest text-[#1A1A18]/70">Form ID: RQ-78A | Status: Listening</p>
              
              <form className="space-y-6 text-left">
                <div className="border-b border-[#1A1A18]">
                  <input 
                    type="text" 
                    placeholder="CITIZEN NAME" 
                    className="w-full bg-transparent py-2 placeholder-[#1A1A18]/40 focus:outline-none font-display text-lg"
                  />
                </div>
                <div className="border-b border-[#1A1A18]">
                  <input 
                    type="email" 
                    placeholder="TELEGRAPH / ELECTRONIC MAIL" 
                    className="w-full bg-transparent py-2 placeholder-[#1A1A18]/40 focus:outline-none font-display text-lg"
                  />
                </div>
                <div className="border-b border-[#1A1A18]">
                  <textarea 
                    placeholder="NATURE OF DISTURBANCE (OPTIONAL)" 
                    rows={3}
                    className="w-full bg-transparent py-2 placeholder-[#1A1A18]/40 focus:outline-none font-serif resize-none"
                  />
                </div>
                
                <div className="pt-6 text-center">
                  <HoverGlowButton>Transmit Request</HoverGlowButton>
                </div>
              </form>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
