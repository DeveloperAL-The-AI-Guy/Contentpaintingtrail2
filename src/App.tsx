import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Hexagon, Circle, Square, Infinity as InfinityIcon } from 'lucide-react';

const PaperTexture = () => (
  <div 
    className="fixed inset-0 opacity-[0.06] pointer-events-none mix-blend-multiply z-50" 
    style={{
      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'
    }}
  />
);

const DecorativeDivider = () => (
  <div className="flex items-center justify-center w-full my-16 relative">
    <div className="h-[1px] w-full bg-[#1A1A18] relative">
      <div className="absolute inset-0 bg-[#00E5FF] blur-[3px] opacity-20"></div>
    </div>
    <div className="absolute bg-[#EAE6DF] px-4 py-1 border border-[#1A1A18] flex items-center gap-3">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
        <Hexagon size={12} className="text-[#1A1A18]" strokeWidth={1.5} />
      </motion.div>
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Section Axis</span>
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
        <Hexagon size={12} className="text-[#1A1A18]" strokeWidth={1.5} />
      </motion.div>
      <div className="absolute inset-0 text-[#00E5FF] blur-[4px] opacity-30"><Hexagon size={16} /></div>
    </div>
  </div>
);

const HoverGlowButton = ({ children }: { children: React.ReactNode }) => (
  <motion.button 
    className="group relative px-10 py-4 border-2 border-[#1A1A18] font-display uppercase tracking-widest text-sm overflow-hidden bg-[#EAE6DF]"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="absolute inset-0 bg-[#1A1A18] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
    <div className="absolute inset-0 bg-[#00E5FF]/20 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out blur-md" />
    <span className="relative z-10 group-hover:text-[#EAE6DF] transition-colors duration-300 font-bold">
      {children}
    </span>
    <div className="absolute top-0 left-0 w-2 h-2 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity" />
  </motion.button>
);

const HistoricalImage = ({ src, alt, overlayType = 'none' }: { src: string, alt: string, overlayType?: 'grid' | 'nodes' | 'data' | 'none' }) => (
  <div className="absolute inset-0 overflow-hidden bg-[#EAE6DF]">
    <img src={src} alt={alt} className="w-full h-full object-cover grayscale sepia opacity-80 contrast-125 mix-blend-multiply" />
    <div className="absolute inset-0 bg-[#1A1A18] mix-blend-screen opacity-10" />
    
    {/* AI Overlays */}
    {overlayType === 'grid' && (
      <div className="absolute inset-0 pointer-events-none z-10">
          <div className="w-full h-full bg-[linear-gradient(rgba(0,229,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.15)_1px,transparent_1px)] bg-[size:32px_32px] mix-blend-screen" />
          <motion.div animate={{ y: ["0%", "100%", "0%"] }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent shadow-[0_0_8px_#00E5FF]" />
      </div>
    )}
    {overlayType === 'nodes' && (
      <div className="absolute inset-0 pointer-events-none z-10">
        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-[40%] left-[30%] w-12 h-12 rounded-full border border-[#00E5FF] shadow-[0_0_15px_#00E5FF] mix-blend-screen flex items-center justify-center">
           <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
        </motion.div>
        <motion.div animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1 }} className="absolute bottom-[25%] right-[35%] w-8 h-8 rounded-full border border-[#00E5FF] shadow-[0_0_10px_#00E5FF] mix-blend-screen flex items-center justify-center">
           <div className="w-1 h-1 bg-[#00E5FF] rounded-full" />
        </motion.div>
        <svg className="absolute inset-0 w-full h-full stroke-[#00E5FF]/40 stroke-[1px] fill-none mix-blend-screen opacity-60">
          <line x1="30%" y1="40%" x2="65%" y2="75%" strokeDasharray="2 4"/>
          <circle cx="65%" cy="75%" r="4" fill="#00E5FF" opacity="0.5" />
        </svg>
      </div>
    )}
    {overlayType === 'data' && (
      <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-end z-10">
        <div className="font-mono text-[9px] text-[#00E5FF] mix-blend-screen uppercase leading-tight opacity-70">
          <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>
            [SYS.NET] ALIGNMENT: NOMINAL<br/>
            COORD: 53.5461° N, 113.4938° W<br/>
            RESONANCE: HARMONIC
          </motion.div>
        </div>
      </div>
    )}
  </div>
);

const CaptionCard = ({ title, data, position }: { title: string, data: string, position: string }) => (
  <div className={`absolute ${position} bg-[#EAE6DF] border border-[#1A1A18] px-3 py-1.5 shadow-sm z-20 flex items-center gap-3`}>
    <span className="font-serif text-xs font-bold uppercase tracking-wider">{title}</span>
    <span className="w-px h-3 bg-[#1A1A18]/30"></span>
    <span className="font-mono text-[10px] text-[#00E5FF] tracking-[0.2em] font-bold flex items-center gap-1.5">
      <span className="w-1 h-1 bg-[#00E5FF] rounded-full shadow-[0_0_4px_#00E5FF] animate-pulse" />
      {data}
    </span>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen font-serif bg-[#EAE6DF] text-[#1A1A18] selection:bg-[#00E5FF] selection:text-[#1A1A18] overflow-x-hidden">
      <PaperTexture />
      
      {/* Symmetrical framing borders */}
      <div className="fixed inset-4 border-[2px] border-[#1A1A18] pointer-events-none z-50 hidden md:block mix-blend-multiply">
        <div className="absolute inset-[4px] border-[0.5px] border-[#1A1A18]" />
      </div>

      <main className="max-w-[1400px] mx-auto px-4 md:px-12 py-12 relative z-10">
        
        {/* Header Ribbon */}
        <header className="border-y-2 border-[#1A1A18] py-2 mb-8 flex flex-col md:flex-row justify-between items-center font-mono text-xs uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <span className="animate-pulse text-[#00E5FF]">✦</span>
            <span>Est. 1905 / Iteration 2.0</span>
          </div>
          <div className="font-display font-bold text-sm tracking-widest my-2 md:my-0">Civic Wellness Board</div>
          <div>Sector: Prairies</div>
        </header>

        {/* 1. HERO GRID SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-0 border-2 border-[#1A1A18] bg-[#1A1A18] p-[1px] mb-20 relative">
          
          {/* Subtle Future lines cutting across the grid */}
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden mix-blend-screen hidden md:block">
            <svg className="w-full h-full stroke-[#00E5FF]/20 stroke-[1px] fill-none">
              <path d="M0,200 L1400,600 M400,0 L800,800" strokeDasharray="4 8" />
              <circle cx="400" cy="200" r="100" />
            </svg>
          </div>

          {/* Left Panel: Archival Jasper Ave (Photo 1) */}
          <div className="md:col-span-3 h-[300px] md:h-[700px] relative bg-[#EAE6DF] border-r border-[#1A1A18] group">
            <HistoricalImage 
              src="https://picsum.photos/seed/jasper/800/1200?grayscale" 
              alt="Archival street view of old Jasper Avenue" 
              overlayType="grid" 
            />
            <CaptionCard title="Fig. A" data="GRID.01" position="top-4 left-4" />
            <div className="absolute bottom-4 left-4 right-4 bg-[#EAE6DF]/90 backdrop-blur-sm border border-[#1A1A18] p-4 text-xs font-serif leading-relaxed z-20">
              Historical anchor: Jasper Avenue transit corridor. Present state: Stable. Latent energies mapping optimal routes.
            </div>
          </div>

          {/* Center Panel: Reiki Practitioner (Photo 4) */}
          <div className="md:col-span-6 h-[500px] md:h-[700px] relative bg-[#EAE6DF] flex flex-col justify-end p-6 md:p-12 overflow-hidden group border-r border-b md:border-b-0 border-[#1A1A18]">
            {/* The Image is the background of this panel */}
            <div className="absolute inset-2 border-[4px] border-double border-[#1A1A18] z-20 pointer-events-none mix-blend-multiply opacity-50" />
            <HistoricalImage 
              src="https://picsum.photos/seed/reiki/1200/1200?grayscale" 
              alt="Reiki practitioner gently providing energetic balance" 
              overlayType="nodes" 
            />
            <CaptionCard title="Fig. B" data="RESONANCE" position="top-4 right-4" />
            
            <div className="relative z-30 bg-[#EAE6DF] border-2 border-[#1A1A18] p-6 md:p-8 mt-auto mx-auto max-w-lg text-center shadow-[8px_8px_0_rgba(26,26,24,1)]">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter leading-[0.9] mb-4">
                Luminous<br/>
                <span className="italic font-normal font-serif text-3xl md:text-4xl text-[#1A1A18]">Prairie</span><br/>
                Practice
              </h1>
              <div className="h-px bg-[#1A1A18] w-12 mx-auto mb-4" />
              <p className="font-serif text-sm uppercase tracking-widest text-[#1A1A18]/80">Harmonic Balancing & Somatic Alignment</p>
            </div>
          </div>

          {/* Right Panels Stack */}
          <div className="md:col-span-3 h-[400px] md:h-[700px] flex flex-col bg-[#1A1A18] gap-[1px]">
            {/* Top Right: Storefront (Photo 2) */}
            <div className="flex-1 relative bg-[#EAE6DF] group overflow-hidden">
               <HistoricalImage 
                  src="https://picsum.photos/seed/storefront/600/600?grayscale" 
                  alt="Historical storefront facade" 
                  overlayType="data" 
                />
                <CaptionCard title="Fig. C" data="STR.22" position="bottom-4 left-4" />
            </div>
            
            {/* Bottom Right: Civic Building (Photo 3) */}
            <div className="flex-1 relative bg-[#EAE6DF] group overflow-hidden">
                <HistoricalImage 
                  src="https://picsum.photos/seed/civic/600/600?grayscale" 
                  alt="Historical civic building architecture" 
                  overlayType="none" 
                />
                <CaptionCard title="Fig. D" data="CIVIC.9" position="top-4 left-4" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#EAE6DF] via-transparent to-transparent opacity-80 z-10" />
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <p className="font-mono text-[10px] uppercase border-l-2 border-[#00E5FF] pl-2 text-[#1A1A18]">
                    Civic foundations serve as structural conduits for subtle fields.
                  </p>
                </div>
            </div>
          </div>
        </section>

        {/* 2. INTRO SECTION */}
        <section className="max-w-4xl mx-auto text-center py-8">
          <div className="inline-block bg-[#1A1A18] text-[#EAE6DF] px-4 py-1 font-mono text-[10px] uppercase tracking-widest mb-8">
            Public Notice — Vol. 1
          </div>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-relaxed italic border-y border-[#1A1A18] py-10 px-4 md:px-12">
            "We approach the human condition with the robust humility of prairie settlers, guided by an emerging intelligence that maps the unseen currents of our vital energy."
          </p>
          <div className="mt-8 text-sm max-w-2xl mx-auto font-serif leading-loose text-left md:text-center px-4">
             A calm, grounded approach to energetic restitution. 
             There are no medical panaceas promised here—only the quiet, methodical removal of static from your underlying system. Our practitioners act as patient conduits, restoring balance so your innate constitution may thrive.
          </div>
        </section>

        <DecorativeDivider />

        {/* 3. METHOD / EXPERIENCE SECTION */}
        <section className="py-8">
          <header className="flex justify-between items-end mb-12 border-b-2 border-[#1A1A18] pb-4">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wider">The Methodology</h2>
            <span className="font-mono text-xs text-[#00E5FF] flex items-center gap-2">
              <Circle size={8} fill="currentColor" /> ACTIVE PROTOCOLS
            </span>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Ground",
                desc: "Establishing an unshakeable somatic anchor. We connect your physical presence to the stable frequency of the earth below.",
                glyph: "◯",
                id: "PR-1"
              },
              {
                title: "Balance",
                desc: "Identifying and resolving dissonant frequencies within the primary energy nodes. A gentle smoothing of internal turbulence.",
                glyph: "▱",
                id: "PR-2"
              },
              {
                title: "Restore",
                desc: "Facilitating the natural flow of vital currents. Returning the system to its optimal, unified state of quiet operational clarity.",
                glyph: "◇",
                id: "PR-3"
              }
            ].map((method, i) => (
              <div key={i} className="border border-[#1A1A18] p-8 relative bg-[#EAE6DF] group hover:bg-[#1A1A18] transition-colors duration-500">
                {/* Vintage Border styling */}
                <div className="absolute inset-1 border-[0.5px] border-[#1A1A18] group-hover:border-[#EAE6DF]/30 transition-colors duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8 text-[#1A1A18] group-hover:text-[#EAE6DF] transition-colors duration-500">
                    <span className="font-display text-2xl px-2 border border-[#1A1A18] group-hover:border-[#EAE6DF] italic">
                      {method.glyph}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em]">{method.id}</span>
                  </div>
                  
                  <h3 className="font-display text-2xl uppercase tracking-widest mb-4 text-[#1A1A18] group-hover:text-[#EAE6DF] transition-colors duration-500">
                    {method.title}
                  </h3>
                  
                  <p className="font-serif text-sm leading-relaxed text-[#1A1A18] group-hover:text-[#EAE6DF]/80 transition-colors duration-500">
                    {method.desc}
                  </p>

                  {/* Future-AI reveal on hover */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 text-[#00E5FF]">
                    <motion.div animate={{ rotate: 90 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}>
                       <Hexagon size={16} strokeWidth={1} />
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <DecorativeDivider />

        {/* 4. SESSION / BOOKING SECTION */}
        <section className="bg-[#1A1A18] text-[#EAE6DF] p-8 md:p-16 relative overflow-hidden border-[4px] border-double border-[#1A1A18] outline outline-2 outline-[#EAE6DF] -outline-offset-8">
          {/* Abstract future layer photo background */}
          <div className="absolute inset-0 opacity-[0.15] mix-blend-luminosity grayscale">
            <img src="https://picsum.photos/seed/abstract/1200/800?grayscale" alt="Abstract future texture" className="w-full h-full object-cover" />
          </div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#00E5FF] mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[#00E5FF]" /> Initiation
              </div>
              <h2 className="font-display text-4xl md:text-5xl uppercase leading-[0.9] mb-6">
                Request<br/><i className="font-serif capitalize text-3xl md:text-4xl text-[#EAE6DF]/70">an Alignment</i>
              </h2>
              <p className="font-serif text-sm opacity-80 max-w-sm leading-relaxed mb-8">
                Sessions are conducted in a quiet, undisturbed environment. Please note that availability is dictated by current energetic conditions and practitioner capacity.
              </p>
              
              <HoverGlowButton>Initiate Contact</HoverGlowButton>
            </div>
            
            <div className="border border-[#EAE6DF]/30 p-6 backdrop-blur-sm bg-[#1A1A18]/50">
              <h3 className="font-display uppercase text-xl mb-4 border-b border-[#EAE6DF]/20 pb-2">Standard Protocol</h3>
              <ul className="space-y-4 font-serif text-sm">
                 <li className="flex justify-between items-center">
                    <span>Initial Consultation</span>
                    <span className="font-mono text-xs opacity-50">15 MIN</span>
                 </li>
                 <li className="flex justify-between items-center">
                    <span>Primary Resonance Sweep</span>
                    <span className="font-mono text-xs opacity-50">30 MIN</span>
                 </li>
                 <li className="flex justify-between items-center text-[#00E5FF]">
                    <span>Deep Harmonic Transfer</span>
                    <span className="font-mono text-xs">45 MIN</span>
                 </li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      {/* 5. FOOTER */}
      <footer className="border-t-[3px] border-[#1A1A18] mt-12 bg-[#EAE6DF] pb-24">
        {/* Archival grid strip */}
        <div className="h-12 w-full border-b border-[#1A1A18] flex items-stretch">
          {[...Array(8)].map((_, i) => (
             <div key={i} className="flex-1 border-r border-[#1A1A18] relative overflow-hidden hidden md:block">
               <HistoricalImage 
                  src={`https://picsum.photos/seed/grid${i}/200/200?grayscale`} 
                  alt="" 
                  overlayType={i % 3 === 0 ? "grid" : "none"} 
                />
             </div>
          ))}
           <div className="flex-1 border-r border-[#1A1A18] relative overflow-hidden block md:hidden">
               <HistoricalImage src="https://picsum.photos/seed/grid_mobile/200/200?grayscale" alt="" />
           </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="font-display text-2xl uppercase tracking-tighter">
            Luminous Prairie
          </div>
          
          <div className="font-mono text-[10px] text-center md:text-right uppercase tracking-[0.2em] text-[#1A1A18]/60 max-w-xs">
            A peaceful synthesis of history and intelligence.<br/>
            Operating outside of conventional medical paradigms.<br/>
            Edmonton, AB.
          </div>
        </div>
      </footer>

    </div>
  );
}

