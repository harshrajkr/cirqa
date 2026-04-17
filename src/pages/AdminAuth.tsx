import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/Button";
import { Link, useNavigate } from "react-router-dom";

export function AdminAuth() {
  const [view, setView] = useState<'prompt' | 'apply' | 'login'>('prompt');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Superiority Golden Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cirqa-gold/10 via-cirqa-black to-cirqa-black opacity-60" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
      </div>

      <AnimatePresence mode="wait">
        {view === 'prompt' && (
          <motion.div 
            key="prompt"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center max-w-2xl"
          >
            <h1 className="font-serif text-4xl md:text-6xl text-white font-medium mb-8 leading-tight drop-shadow-[0_0_30px_rgba(212,180,118,0.3)]">
              Want to become an approver member of CIRQA?
            </h1>
            <p className="text-cirqa-muted text-lg font-light mb-12 tracking-wide">
              Join the inner sanctum. Shape the future of India's most exclusive network.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button onClick={() => setView('apply')} size="lg" className="px-10 py-6 text-lg border border-cirqa-gold/30 hover:border-cirqa-gold bg-cirqa-gold/10 hover:bg-cirqa-gold text-cirqa-gold hover:text-black transition-all duration-500 shadow-[0_0_20px_rgba(212,180,118,0.1)] hover:shadow-[0_0_40px_rgba(212,180,118,0.4)]">
                Apply for Admin
              </Button>
              <Button onClick={() => setView('login')} variant="ghost" size="lg" className="px-10 py-6 text-lg tracking-widest uppercase text-white/50 hover:text-white">
                Admin Login
              </Button>
            </div>
          </motion.div>
        )}

        {view === 'apply' && (
          <motion.div 
            key="apply"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-lg w-full glass-panel p-10 md:p-16 rounded-2xl border border-cirqa-gold/20 shadow-[0_0_50px_rgba(212,180,118,0.1)]"
          >
            <h2 className="font-serif text-3xl text-white mb-2 text-center text-cirqa-gold shadow-cirqa-gold drop-shadow-md">Admin Application</h2>
            <p className="text-center text-cirqa-muted text-sm mb-10 tracking-widest uppercase">The Highest Echelon</p>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setView('prompt'); }}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-cirqa-gold/70">Full Name</label>
                <input required className="w-full bg-transparent border-b border-cirqa-gold/30 pb-3 text-white focus:border-cirqa-gold outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-cirqa-gold/70">Secret Key</label>
                <input required type="password" placeholder="Provided by deeply inner circle" className="w-full bg-transparent border-b border-cirqa-gold/30 pb-3 text-white focus:border-cirqa-gold outline-none transition-colors placeholder:text-white/10" />
              </div>
              <Button type="submit" className="w-full mt-4 py-4 bg-cirqa-gold text-black hover:bg-white transition-colors duration-500">
                Submit Request
              </Button>
              <button type="button" onClick={() => setView('prompt')} className="w-full text-center text-xs text-cirqa-muted hover:text-white pt-6 uppercase tracking-widest">
                Return
              </button>
            </form>
          </motion.div>
        )}

        {view === 'login' && (
          <motion.div 
            key="login"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-md w-full"
          >
            <div className="absolute inset-0 bg-cirqa-gold/5 blur-3xl rounded-full" />
            <div className="relative glass-panel p-10 md:p-14 rounded-2xl border border-white/10 overflow-hidden group hover:border-cirqa-gold/40 transition-colors duration-700">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cirqa-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <h2 className="font-serif text-3xl text-white mb-10 text-center tracking-wide">Command Access</h2>
              
              <form className="space-y-8" onSubmit={handleLogin}>
                <div className="space-y-2 relative">
                  <label className="text-xs uppercase tracking-wider text-white/50">Admin Identifier</label>
                  <input required className="w-full bg-transparent border-b border-white/20 pb-3 text-xl text-white focus:border-cirqa-gold outline-none transition-colors" />
                </div>
                <div className="space-y-2 relative">
                  <label className="text-xs uppercase tracking-wider text-white/50">Passcode</label>
                  <input required type="password" title="password" className="w-full bg-transparent border-b border-white/20 pb-3 text-xl text-white focus:border-cirqa-gold outline-none transition-colors tracking-widest" />
                </div>
                
                <Button type="submit" className="w-full py-5 text-sm tracking-widest uppercase bg-white text-black hover:bg-cirqa-gold transition-colors duration-500">
                  Enter Command Center
                </Button>
                
                <button type="button" onClick={() => setView('prompt')} className="w-full text-center text-xs text-cirqa-muted hover:text-white pt-4 uppercase tracking-widest">
                  Return
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
