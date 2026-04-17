import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { NoiseFx } from "./NoiseFx";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/Button";
import { BackgroundRing } from "./BackgroundRing";
import { useEffect, useState } from "react";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrollState, setScrollState] = useState<'top' | 'middle' | 'bottom'>('top');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      
      // Delay showing top nav buttons until the hero content visually passes out of frame (~85% of screen height)
      if (scrollY < window.innerHeight * 0.85) {
        setScrollState('top');
      } else if (scrollY > maxScroll - 300) {
        setScrollState('bottom');
      } else {
        setScrollState('middle');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cirqa-black text-white">
      <NoiseFx />
      <BackgroundRing />
      
      {/* Completely Transparent Header & Logo with hover meaning */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 md:px-12 bg-transparent pointer-events-none">
        
        <div className="group relative pointer-events-auto">
          {/* Logo with mix-blend-difference to create high contrast on both golden rings & white text below */}
          <Link 
            to={localStorage.getItem("isLoggedIn") === "true" ? "/dashboard" : "/"} 
            className="text-2xl font-serif tracking-widest uppercase relative z-10 block mix-blend-difference text-white" 
          >
            CIRQA
          </Link>
          <div className="absolute left-0 top-full mt-4 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 w-[max-content] pointer-events-none">
            <span className="text-xs font-light tracking-wide text-cirqa-gold border-l-2 border-cirqa-gold/40 pl-4 py-1 block mt-2 bg-cirqa-black/20 backdrop-blur-md rounded-r-md">
              <strong className="font-semibold block mb-1 tracking-widest text-[10px] uppercase text-white/80">CIRQA /ˈsɜːrkə/</strong> 
              The private, verified circle.<br /> Made in India for Indians.
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-6 pointer-events-auto">
          {localStorage.getItem("isLoggedIn") === "true" ? (
             <button 
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("userName");
                navigate("/", { replace: true });
              }}
              className="text-sm tracking-wide text-white hover:text-white transition-opacity mix-blend-difference duration-500" 
            >
              Logout
            </button>
          ) : (
            <>
              <Link 
                to="/login" 
                className={`text-sm tracking-wide text-white hover:text-white transition-opacity mix-blend-difference duration-500 ${
                  scrollState === 'middle' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                Member Login
              </Link>
              <Link 
                to="/apply"
                className={`transition-opacity duration-500 ${
                  scrollState !== 'top' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                <Button variant="outline" size="sm" className="hidden sm:inline-flex backdrop-blur-md bg-cirqa-black/10 border-white/20">
                  Apply for Access
                </Button>
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main 
        className="flex-grow relative z-10 pointer-events-none [&>*]:pointer-events-auto [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]" 
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Update */}
      <footer className="relative z-10 pointer-events-auto py-5 px-6 md:px-12 border-t border-cirqa-border/20 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cirqa-muted backdrop-blur-sm bg-cirqa-black/20">
        <p>Made in India for Indians <span className="mx-1">🖤</span> CIRQA Private Network.</p>
        <div className="flex gap-6">
          <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
        </div>
      </footer>
    </div>
  );
}
