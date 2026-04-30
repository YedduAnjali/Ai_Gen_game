import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 22;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 140;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = { 
        x: prevSnake[0].x + direction.x, 
        y: prevSnake[0].y + direction.y 
      };

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused]);

  const generateFood = () => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, Math.max(80, BASE_SPEED - Math.floor(score / 50) * 5));
    return () => clearInterval(gameLoop);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff2d55';
    ctx.fillStyle = '#ff2d55';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    ctx.shadowColor = '#00dfff';
    ctx.shadowBlur = 10;
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00dfff' : 'rgba(0, 223, 255, 0.6)';
      
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      ctx.beginPath();
      if (isHead) {
        ctx.roundRect(x, y, size, size, 4);
      } else {
        ctx.roundRect(x, y, size, size, 2);
      }
      ctx.fill();
    });

  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood();
  };

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl px-4 py-6">
      <div className="flex justify-between w-full glass-panel p-6 items-center border-white/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-500/30 animate-pulse" />
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-[0.5em] text-white/40 font-mono mb-2">NEURAL_DEPOSIT</span>
            <span 
              className="text-4xl md:text-5xl font-digital text-cyan-400 neon-text-cyan glitch-text leading-none"
              data-text={score.toString().padStart(4, '0')}
            >
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] uppercase tracking-[0.5em] text-white/40 font-mono mb-2">MAX_INTEGRITY</span>
          <span 
            className="text-4xl md:text-5xl font-digital text-pink-500 neon-text-pink glitch-text leading-none"
            data-text={highScore.toString().padStart(4, '0')}
          >
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group p-1 bg-white/5">
        <canvas
          ref={canvasRef}
          width={440}
          height={440}
          className="bg-black border border-white/10"
          style={{ width: '100%', maxWidth: '440px', height: 'auto', aspectRatio: '1/1' }}
        />

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10 p-8 text-center"
            >
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              
              {isGameOver ? (
                <>
                  <h2 className="text-3xl font-black mb-4 text-pink-500 uppercase tracking-widest glitch-text" data-text="SIGNAL_LOST">SIGNAL_LOST</h2>
                  <p className="text-white/40 mb-10 font-mono text-[10px] uppercase tracking-[0.3em]">Integrity failure at segment {snake.length}</p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 px-10 py-4 border-2 border-pink-600 text-pink-500 hover:bg-pink-600 hover:text-white font-bold uppercase tracking-[0.4em] transition-all active:scale-95 text-xs"
                  >
                    <RefreshCw size={16} /> REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-black mb-8 text-cyan-400 uppercase tracking-widest glitch-text" data-text="LINK_STABLE">LINK_STABLE</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-3 px-10 py-4 border-2 border-cyan-600 text-cyan-500 hover:bg-cyan-600 hover:text-white font-bold uppercase tracking-[0.4em] transition-all active:scale-95 text-xs"
                  >
                    <Play size={16} /> INITIALIZE_LINK
                  </button>
                  <p className="mt-12 text-white/20 text-[9px] font-mono uppercase tracking-[0.5em]">Input: [ARROW_KEYS] | Logic: Sequential</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="flex gap-4 w-full">
         <div className="flex-1 glass-panel p-4 text-center border-white/5">
            <span className="text-[8px] text-white/30 uppercase tracking-[0.3em] block mb-2">SYSTEM_STATUS</span>
            <span className={`text-[10px] font-mono uppercase tracking-[0.2em] ${isGameOver ? 'text-pink-500' : isPaused ? 'text-yellow-500' : 'text-cyan-500'}`}>
              {isGameOver ? 'TERMINATED' : isPaused ? 'STANDBY' : 'NOMINAL_FLOW'}
            </span>
         </div>
         <div className="flex-1 glass-panel p-4 text-center border-white/5">
            <span className="text-[8px] text-white/30 uppercase tracking-[0.3em] block mb-2">PULSE_FREQ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-pink-500">
               {Math.floor(100 + (score/50) * 10)} GigaHertz
            </span>
         </div>
      </div>
    </div>
  );
}
