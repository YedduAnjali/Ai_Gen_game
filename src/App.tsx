import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, Info } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between py-6 md:py-10 px-4 relative bg-[#050505]">
      {/* HUD Scan Line */}
      <div className="scanning-line" />
      
      {/* Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.4)_100%)]" />

      <header className="z-10 w-full max-w-7xl flex flex-col items-center gap-2 mb-10 glitch-tear">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           className="px-3 py-0.5 border border-cyan-500/50 text-[9px] font-mono tracking-[0.4em] text-cyan-400 mb-1 bg-cyan-900/10"
        >
          MAINFRAME_LINK // V2.9.0-BETA
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter text-center glitch-text"
          data-text="NEURAL_TERMINAL"
        >
          NEURAL_TERMINAL
        </motion.h1>
      </header>

      <main className="z-10 w-full max-w-7xl flex flex-col lg:flex-row items-center lg:items-center justify-center gap-10 lg:gap-12 flex-1">
        {/* SIDELINK A */}
        <div className="hidden xl:flex flex-col gap-4 w-40">
           <div className="glass-panel p-4 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-2 bg-pink-500" />
              <h4 className="text-[9px] uppercase tracking-widest text-white/40">Proto_Log</h4>
              <p className="text-[10px] text-zinc-400 leading-relaxed uppercase">
                &gt; Signal locked.<br/>
                &gt; Fragments detected.<br/>
                &gt; Consume to grow.
              </p>
           </div>
           <div className="glass-panel p-4 flex flex-col gap-2 border-pink-500/30">
              <h4 className="text-[9px] uppercase tracking-widest text-white/40">Sync_Rate</h4>
              <div className="w-full h-1 bg-white/5">
                 <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "88%" }}
                    className="h-full bg-pink-500 shadow-[0_0_10px_#ff2d55]"
                 />
              </div>
              <span className="text-[10px] text-pink-500 self-end">88.4%</span>
           </div>
        </div>

        {/* CORE INTERFACE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex justify-center relative p-1 bg-white/5 border border-white/10"
        >
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-500" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-white/20" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-white/20" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-pink-500" />
          <SnakeGame />
        </motion.div>

        {/* MEDIA_LINK */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-auto"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="z-10 w-full max-w-7xl mt-12 py-4 border-y border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 bg-black/50">
        <div className="flex items-center gap-4 px-4">
          <span className="text-[9px] text-cyan-400 uppercase tracking-[0.4em] animate-pulse">Connection: Secure</span>
          <div className="h-4 w-px bg-white/10" />
          <span className="text-[9px] text-zinc-500 uppercase tracking-[0.2em]">UID: AIS-8843-1875</span>
        </div>
        
        <div className="flex items-center gap-6 px-4">
           <div className="flex items-center gap-2">
              <span className="text-[9px] text-zinc-500">SYSTEM_STABILITY</span>
              <div className="flex gap-0.5">
                 {[1,2,3,4,5].map(i => <div key={i} className={`w-1.5 h-3 ${i < 5 ? 'bg-cyan-500' : 'bg-white/10'}`} />)}
              </div>
           </div>
           <Github size={12} className="text-zinc-500 hover:text-white cursor-pointer" />
        </div>
      </footer>
    </div>
  );
}
