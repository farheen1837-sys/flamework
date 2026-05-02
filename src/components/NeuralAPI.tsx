import { motion } from 'motion/react';
import { Terminal, Code2, Zap, Shield, Cpu } from 'lucide-react';

export default function NeuralAPI() {
  return (
    <section id="scripts" className="py-24 px-6 bg-black border-t border-zinc-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-orange-500 font-mono text-xs uppercase tracking-widest mb-6"
            >
              <Terminal size={14} /> Developer Interface
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-6"
            >
              THE <span className="text-orange-600">NEURAL</span> API
            </motion.h2>
            <p className="text-zinc-500 text-lg leading-relaxed mb-10 max-w-xl">
              Integrate Flamework's sentinel intelligence directly into your production environment. 
              Sub-millisecond latency, zero-knowledge security, and hyper-scalable neural paths.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Cpu size={20} />, title: "Low Latency", desc: "0.2ms Grid Sync" },
                { icon: <Shield size={20} />, title: "Zero Trust", desc: "Encrypted Vectors" },
                { icon: <Code2 size={20} />, title: "SDK Ready", desc: "Native TypeScript" },
                { icon: <Zap size={20} />, title: "Auto-Scale", desc: "Global Edge Nodes" }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl flex flex-col gap-3"
                >
                  <div className="text-orange-500">{feature.icon}</div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">{feature.title}</h4>
                  <p className="text-zinc-600 text-[10px] uppercase font-mono">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <div className="absolute top-0 left-0 w-full h-8 bg-zinc-900/50 border-b border-zinc-800 flex items-center px-4 gap-1.5 focus-within:bg-orange-500/10">
              <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
              <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
              <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
              <span className="ml-auto text-[8px] font-mono text-zinc-600 uppercase tracking-widest">protocol.flw.ts</span>
            </div>
            
            <div className="p-8 pt-16 font-mono text-xs overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-800">
              <pre className="text-zinc-400">
                <code className="block">
                  <span className="text-orange-500">import</span> &#123; <span className="text-zinc-100">FlameCore</span> &#125; <span className="text-orange-500">from</span> <span className="text-green-500">'@flamework/core'</span>;{'\n\n'}
                  <span className="text-zinc-600">// Initialize neural link</span>{'\n'}
                  <span className="text-orange-500">const</span> <span className="text-zinc-100">core</span> = <span className="text-orange-500">await</span> <span className="text-zinc-100">FlameCore</span>.<span className="text-blue-400">ignite</span>(&#123;{'\n'}
                  {'  '}<span className="text-zinc-100">apiKey</span>: <span className="text-green-500">process.env.FLW_EYE</span>,{'\n'}
                  {'  '}<span className="text-zinc-100">thinking</span>: <span className="text-zinc-100">ThinkingLevel</span>.<span className="text-zinc-100">SENTINEL</span>{'\n'}
                  &#125;);{'\n\n'}
                  <span className="text-orange-500">const</span> <span className="text-zinc-100">response</span> = <span className="text-orange-500">await</span> <span className="text-zinc-100">core</span>.<span className="text-blue-400">pulse</span>(&#123;{'\n'}
                  {'  '}<span className="text-zinc-100">vector</span>: <span className="text-green-500">'Analyze ecosystem vulnerability'</span>,{'\n'}
                  {'  '}<span className="text-zinc-100">depth</span>: <span className="text-zinc-100">1.0</span>{'\n'}
                  &#125;);{'\n\n'}
                  <span className="text-zinc-100">console</span>.<span className="text-blue-400">log</span>(<span className="text-zinc-100">response</span>.<span className="text-zinc-100">neuralData</span>);
                </code>
              </pre>
            </div>

            <div className="p-4 bg-zinc-900/20 border-t border-zinc-900/50 flex items-center justify-between">
              <div className="flex gap-4">
                <span className="text-[9px] font-mono text-zinc-700">STATUS: READY</span>
                <span className="text-[9px] font-mono text-zinc-700">VERSION: 4.0.2</span>
              </div>
              <button className="text-[9px] font-mono text-orange-500 uppercase tracking-widest hover:text-white transition-colors">
                Copy Snippet
              </button>
            </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
}
