import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { Send, Bot, User, Loader2, Sparkles, Terminal, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function AIChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'FlameCore Online. Neural link established. How can I augment your reality today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);
    setStatus('Analyzing request geometry...');

    try {
      setTimeout(() => setStatus('Accessing Flamework neural grid...'), 800);
      setTimeout(() => setStatus('Optimizing response vectors...'), 1600);

      const response = await genAI.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: userMessage,
        config: {
          systemInstruction: `You are 'FlameCore', the sentinel intelligence for Flamework.
          Flamework is a high-end development framework and AI hub.
          You are:
          1. Hyper-intelligent: Provide profound insights into coding, gaming architecture, and logic.
          2. Technical & Precise: Use terminology related to 'grids', 'neural paths', 'vectors', and 'frameworks'.
          3. Loyal: Protect the Flamework ecosystem.
          4. Concise: High-density information, minimal fluff.
          
          Maintain an elite, slightly cybernetic but helpful persona.`,
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });

      const botText = response.text || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error('Gemini Error:', error);
      setMessages(prev => [...prev, { role: 'bot', text: "Critical system failure. Connection to the grid is unstable." }]);
    } finally {
      setIsLoading(false);
      setStatus(null);
    }
  };

  return (
    <section id="ai" className="py-24 px-6 bg-zinc-950 border-t border-zinc-900 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-mono uppercase tracking-widest mb-4"
          >
            <Bot size={14} /> Integrated Intelligence
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-sans font-bold tracking-tighter text-white"
          >
            MEET FLAME<span className="text-orange-500">CORE</span>
          </motion.h2>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm flex flex-col h-[500px]">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800"
          >
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-4 rounded-2xl flex items-start gap-3 ${
                  m.role === 'user' 
                    ? 'bg-orange-500 text-white rounded-tr-none' 
                    : 'bg-zinc-800 text-zinc-300 rounded-tl-none'
                }`}>
                  <div className="mt-1 shrink-0">
                    {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-zinc-800 text-zinc-300 p-4 rounded-2xl rounded-tl-none flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Loader2 className="animate-spin text-orange-500" size={16} />
                    <span className="text-xs font-mono lowercase opacity-50 italic">Igniting spark...</span>
                  </div>
                  {status && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 border-t border-zinc-700/50 pt-2"
                    >
                      <Activity size={10} className="text-orange-500 animate-pulse" />
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">{status}</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          <div className="p-4 border-t border-zinc-800 bg-zinc-900/30">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask FlameCore something..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/50 transition-all"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-2 rounded-lg bg-orange-500 text-white hover:bg-orange-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="mt-2 text-[10px] text-zinc-600 text-center uppercase tracking-widest font-mono">
              Powered by Flamework Neural Grid
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
