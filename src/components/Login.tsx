import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Mail, Lock, ArrowRight, Github, Chrome, ShieldCheck, Database, Fingerprint, Loader2, AlertCircle, RefreshCw } from 'lucide-react';

interface LoginProps {
  onBack: () => void;
  onLogin: () => void;
}

type AuthStep = 'identity' | 'verification' | 'finalizing';

export default function Login({ onBack, onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [authStep, setAuthStep] = useState<AuthStep>('identity');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const simulateAuth = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Initial Identity Check
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (email === 'error@flamework.io') {
      setError('ACCESS BLOCKED: Identity footprint unrecognized.');
      setIsLoading(false);
      return;
    }

    setAuthStep('verification');
    setIsLoading(false);
  };

  const handleFinalize = async () => {
    setIsLoading(true);
    // Simulated Neural Verification
    await new Promise(resolve => setTimeout(resolve, 2000));
    onLogin();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6 overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.1, blur: '20px' }}
        className="relative z-10 w-full max-w-xl"
      >
        <div className="bg-zinc-950 border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,1)] rounded-3xl overflow-hidden backdrop-blur-3xl">
          {/* Header Status Bar */}
          <div className="px-6 py-3 bg-zinc-900/50 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-4 text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-500">
              <span className="flex items-center gap-1.5"><Database size={10} className="text-orange-500" /> DB: LOCALHOST</span>
              <span className="flex items-center gap-1.5"><ShieldCheck size={10} className="text-green-500" /> SSL: ACTIVE</span>
            </div>
            <div className="flex gap-1.5">
              {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-800"></div>)}
            </div>
          </div>

          <div className="p-10">
            <AnimatePresence mode="wait">
              {authStep === 'identity' ? (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="flex flex-col items-center mb-10">
                    <motion.div 
                      animate={{ 
                        boxShadow: isLoading ? "0 0 40px rgba(234,88,12,0.4)" : "0 0 20px rgba(0,0,0,0)"
                      }}
                      className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mb-6"
                    >
                      {isLoading ? <Loader2 className="animate-spin text-white" size={32} /> : <Flame className="text-white" size={32} fill="currentColor" />}
                    </motion.div>
                    <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">
                       FLAME<span className="text-orange-500">WORK</span> TERMINAL
                    </h1>
                    <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em]">Initialize Authentication Protocol</p>
                  </div>

                  <form className="space-y-6" onSubmit={simulateAuth}>
                    <div className="space-y-4">
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-orange-500 transition-colors" size={18} />
                        <input 
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="IDENTIFIER (EMAIL)"
                          className="w-full bg-black border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-sm font-mono text-white placeholder:text-zinc-800 focus:outline-none focus:border-orange-500/50 transition-all uppercase"
                        />
                      </div>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-orange-500 transition-colors" size={18} />
                        <input 
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="KEY_CODE (PASSWORD)"
                          className="w-full bg-black border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-sm font-mono text-white placeholder:text-zinc-800 focus:outline-none focus:border-orange-500/50 transition-all uppercase"
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-mono uppercase tracking-wider rounded-lg"
                        >
                          <AlertCircle size={14} /> {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full group relative overflow-hidden bg-white hover:bg-orange-600 text-black hover:text-white font-black py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-xs"
                    >
                      {isLoading ? 'Verifying...' : 'Begin Protocol'}
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="relative mb-12">
                     <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border border-dashed border-orange-500/30 scale-150"
                     />
                     <div className="w-24 h-24 rounded-full border border-orange-500/50 flex items-center justify-center bg-orange-500/5 backdrop-blur-md">
                        {isLoading ? <RefreshCw className="animate-spin text-orange-500" size={40} /> : <Fingerprint className="text-orange-500" size={40} />}
                     </div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white uppercase tracking-tighter mb-4">Neural Scanner Active</h2>
                  <div className="space-y-2 mb-10 max-w-xs">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest leading-relaxed">
                      Please hold position for final encrypted sync. Verifying biological signature against grid registry...
                    </p>
                    <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2 }}
                        className="h-full bg-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.8)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full">
                    <button 
                      onClick={() => setAuthStep('identity')}
                      className="py-4 border border-zinc-800 rounded-xl text-[10px] font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
                    >
                      Abort Protocol
                    </button>
                    <button 
                      onClick={handleFinalize}
                      disabled={isLoading}
                      className="py-4 bg-orange-600 rounded-xl text-[10px] font-mono uppercase tracking-widest text-white font-bold hover:bg-orange-500 transition-colors shadow-lg shadow-orange-600/20"
                    >
                      Confirm Identity
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 pt-8 border-t border-zinc-900 flex justify-center gap-8">
              <a href="#" className="text-zinc-700 hover:text-zinc-500 transition-colors uppercase font-mono text-[9px] tracking-widest flex items-center gap-2"><Chrome size={12} /> Google Cloud Auth</a>
              <a href="#" className="text-zinc-700 hover:text-zinc-500 transition-colors uppercase font-mono text-[9px] tracking-widest flex items-center gap-2"><Github size={12} /> Dev Registry</a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Perimeter Status */}
      <div className="absolute bottom-10 right-10 text-right opacity-30 select-none">
        <p className="text-[9px] font-mono text-orange-500 uppercase tracking-[0.3em]">System Entropy: 0.002%</p>
        <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em]">Load Balance: Optimized</p>
      </div>
    </div>
  );
}

