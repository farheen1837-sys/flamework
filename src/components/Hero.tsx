import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowDownRight, Globe, Zap } from 'lucide-react';

export default function Hero() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section ref={targetRef} className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-black">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-orange-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-zinc-800/20 rounded-full blur-[100px] opacity-20"></div>
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
        ></div>
      </div>

      <motion.div 
        style={{ opacity, scale, y }}
        className="relative z-10 w-full px-6 max-w-7xl mx-auto text-center"
      >
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex items-center gap-4 text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em]"
          >
            <span className="w-12 h-px bg-zinc-800"></span>
            Next-Gen Gaming Framework
            <span className="w-12 h-px bg-zinc-800"></span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[18vw] md:text-[12vw] font-black leading-[0.85] tracking-tighter text-white uppercase drop-shadow-2xl"
          >
            FLAME<br/>
            <span className="text-orange-600 inline-block">WORK</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl"
          >
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                <Globe size={20} />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Global Network</h4>
                <p className="text-[10px] text-zinc-500 font-mono uppercase">240+ Game Servers</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 rounded-2xl bg-orange-600 shadow-[0_0_30px_rgba(234,88,12,0.3)] border border-orange-500">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                <Zap size={20} fill="currentColor" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Ultra Performance</h4>
                <p className="text-[10px] text-white/70 font-mono uppercase">0.2ms Framework Latency</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                <ArrowDownRight size={20} />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Scale Fast</h4>
                <p className="text-[10px] text-zinc-500 font-mono uppercase">1.2M Concurrent Users</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 hidden xl:block"
      >
        <div className="w-48 h-48 rounded-3xl border border-zinc-800/50 bg-zinc-950/20 backdrop-blur-sm p-8 flex flex-col justify-end">
          <p className="text-zinc-500 text-[10px] font-mono mb-2">VERSION</p>
          <p className="text-white font-black text-4xl">4.0.2</p>
        </div>
      </motion.div>

      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-10 hidden xl:block"
      >
        <div className="w-32 h-32 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm flex items-center justify-center">
          <div className="text-orange-500 font-bold text-xs uppercase tracking-tighter">Production<br/>Ready</div>
        </div>
      </motion.div>
    </section>
  );
}
