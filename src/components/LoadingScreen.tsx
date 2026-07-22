import { motion } from 'motion/react';
import { Sparkles, Volume2, Play } from 'lucide-react';

interface LoadingScreenProps {
  progress: number;
  onStart: () => void;
}

export function LoadingScreen({ progress, onStart }: LoadingScreenProps) {
  const isComplete = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070609] text-neutral-100 select-none overflow-hidden"
    >
      {/* Background Subtle Glowing Energy Particle Ring */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none animate-pulse" />

      <div className="relative z-10 flex flex-col items-center max-w-lg px-8 text-center">
        {/* Glowing Seed Emblem */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              '0 0 20px rgba(16,185,129,0.2)',
              '0 0 50px rgba(16,185,129,0.5)',
              '0 0 20px rgba(16,185,129,0.2)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 mb-8 rounded-full border border-emerald-500/40 bg-emerald-950/40 flex items-center justify-center text-emerald-400 backdrop-blur-md"
        >
          <Sparkles className="w-10 h-10 animate-spin-slow" />
        </motion.div>

        <span className="text-xs uppercase tracking-[0.3em] font-mono text-emerald-500 mb-2">
          Interactive Cinematic Experience
        </span>

        <h1 className="text-4xl md:text-5xl font-serif tracking-wider text-amber-100 font-light mb-4">
          The Last Seed
        </h1>

        <p className="text-xs md:text-sm text-neutral-400 font-serif italic mb-10 max-w-sm leading-relaxed">
          &ldquo;When the sky turned black and the oceans burned, all life ceased to bloom. Only one fragment of green remained.&rdquo;
        </p>

        {/* Animated Percentage and Progress Bar */}
        <div className="w-full max-w-xs mb-8">
          <div className="flex justify-between items-center text-xs font-mono text-emerald-400 mb-2">
            <span className="tracking-widest">INITIALIZING BIOSPHERE</span>
            <span className="font-bold">{progress}%</span>
          </div>

          <div className="w-full h-1.5 bg-neutral-900 border border-neutral-800 rounded-full overflow-hidden p-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300 rounded-full shadow-[0_0_10px_#10b981]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Enter Experience Button once loaded */}
        {isComplete ? (
          <motion.button
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="group relative flex items-center gap-3 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold font-mono text-xs uppercase tracking-widest rounded-full shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-neutral-950" />
            <span>Enter Scene I: The Fallen Earth</span>
          </motion.button>
        ) : (
          <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono tracking-wider">
            <Volume2 className="w-3.5 h-3.5 animate-pulse text-emerald-500" />
            <span>Headphones Recommended</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
