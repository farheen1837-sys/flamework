import { motion } from 'motion/react';
import { Flame, Menu, Search, User } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
}

export default function Header({ onLoginClick }: HeaderProps) {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
              <Flame className="text-white" size={24} fill="currentColor" />
            </div>
            <span className="text-2xl font-black text-white tracking-tighter uppercase">Flame<span className="text-orange-500">work</span></span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {['AI Hub', 'scripts', 'community'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4 px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-full backdrop-blur-md">
            <Search size={16} className="text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search universe..." 
              className="bg-transparent border-none text-xs text-white placeholder:text-zinc-600 focus:ring-0 w-32 focus:w-48 transition-all"
            />
          </div>
          <button 
            onClick={onLoginClick}
            className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
          >
            <Search size={20} className="sm:hidden" />
            <User size={20} />
          </button>
          <button className="p-2 rounded-full bg-white text-black hover:bg-orange-500 transition-colors">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
