import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, ListMusic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Synthwave Unit",
    cover: "https://picsum.photos/seed/neon1/400/400",
    color: "#ff2d55"
  },
  {
    id: 2,
    title: "Circuit Breaker",
    artist: "Digital Dreams AI",
    cover: "https://picsum.photos/seed/cyber2/400/400",
    color: "#00dfff"
  },
  {
    id: 3,
    title: "Late Night Grid",
    artist: "Cyber Flow",
    cover: "https://picsum.photos/seed/retro3/400/400",
    color: "#af52de"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const currentTrack = TRACKS[currentTrackIndex];
  
  // Simulate progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.2));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-sm glass-panel flex flex-col relative group overflow-hidden border-2 border-white/20">
      <div className="absolute top-0 right-0 p-2 text-[8px] text-white/20 font-mono z-20 pointer-events-none">
        MEDIA_STREAM // BUFFERING...
      </div>
      
      <div className="relative aspect-video w-full overflow-hidden border-b-2 border-white/10">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentTrack.id}
            src={currentTrack.cover}
            initial={{ opacity: 0, filter: "grayscale(1) contrast(2)" }}
            animate={{ opacity: 1, filter: "grayscale(0) contrast(1.2)" }}
            exit={{ opacity: 0, filter: "grayscale(1) contrast(2)" }}
            className="w-full h-full object-cover"
            alt={currentTrack.title}
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-black/40 flex items-end p-4">
          <div className="w-full bg-black/80 p-3 border-l-4 border-cyan-500">
             <motion.h3 
               key={`title-${currentTrack.id}`}
               className="text-lg font-black text-white uppercase tracking-tighter glitch-text"
               data-text={currentTrack.title}
             >
               {currentTrack.title}
             </motion.h3>
             <p className="text-white/40 text-[9px] uppercase tracking-[0.3em] font-mono mt-1">&gt; {currentTrack.artist}</p>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="h-1.5 w-full bg-white/5 overflow-hidden">
            <motion.div 
              className="h-full bg-white shadow-[0_0_10px_#fff]" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[8px] text-white/30 font-mono uppercase tracking-widest">
            <span>{Math.floor((progress * 180) / 100 / 60)}:{(Math.floor((progress * 180) / 100) % 60).toString().padStart(2, '0')}</span>
            <span>STREAM_EOF // 03:00</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
           <button className="text-white/30 hover:text-cyan-400 transition-colors" title="Playlist">
             <ListMusic size={14} />
           </button>

           <div className="flex items-center gap-6">
             <button onClick={handlePrev} className="text-white/60 hover:text-white transition-colors">
               <SkipBack size={20} fill="currentColor" />
             </button>
             <button 
               onClick={() => setIsPlaying(!isPlaying)}
               className="w-12 h-12 border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all active:scale-95"
             >
               {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-1" fill="currentColor" />}
             </button>
             <button onClick={handleNext} className="text-white/60 hover:text-white transition-colors">
               <SkipForward size={20} fill="currentColor" />
             </button>
           </div>

           <button className="text-white/30 hover:text-pink-500 transition-colors" title="Volume">
             <Volume2 size={14} />
           </button>
        </div>
      </div>

      <div className="border-t border-white/10 p-3 flex gap-2 overflow-x-auto bg-white/5">
        {TRACKS.map((track, index) => (
          <button 
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(index);
              setProgress(0);
            }}
            className={`flex-shrink-0 w-10 h-10 border transition-all ${currentTrackIndex === index ? 'border-cyan-500 bg-cyan-500/20' : 'border-white/10 opacity-30 hover:opacity-100'}`}
          >
            <img src={track.cover} className="w-full h-full object-cover grayscale contrast-125" alt={track.title} />
          </button>
        ))}
      </div>
    </div>
  );
}
