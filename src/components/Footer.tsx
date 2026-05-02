import { Flame, Twitter, Github, Globe, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
                <Flame className="text-white" size={18} fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-white tracking-tighter uppercase">Flame<span className="text-orange-500">work</span></span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              The ultimate high-performance framework for game developers and enthusiasts. Build, scale, and conquer.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Github, Globe, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 border border-zinc-900 rounded-lg text-zinc-600 hover:text-orange-500 hover:border-orange-500/30 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Platform</h4>
            <ul className="space-y-4">
              {['Features', 'Benchmarks', 'Documentation', 'Changelog'].map(item => (
                <li key={item}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Resources</h4>
            <ul className="space-y-4">
              {['Community scripts', 'Plugin Market', 'Security', 'Open Source'].map(item => (
                <li key={item}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Stay Ignited</h4>
            <div className="flex flex-col gap-4">
              <p className="text-zinc-500 text-sm">Join 50k+ developers building the future.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="name@domain.com" 
                  className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500 w-full"
                />
                <button className="bg-orange-600 hover:bg-orange-500 px-4 py-2 rounded-lg text-white font-bold transition-all">→</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-900 gap-4">
          <p className="text-zinc-700 text-[10px] font-mono uppercase tracking-[0.2em]">
            © 2026 FLAMEWORK SYSTEMS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-zinc-700 text-[10px] font-mono uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-zinc-400">Terms of Core</a>
            <a href="#" className="hover:text-zinc-400">Privacy Protocols</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
