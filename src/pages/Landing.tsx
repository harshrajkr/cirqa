import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../components/ui/Button";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({ children, className = "" }: { children: string; className?: string }) => {
  return (
    <span className={`scrub-text inline-flex flex-wrap ${className}`}>
      {children.split(/(\s+)/).map((word, idx) => {
        if (word.trim() === "") return <span key={idx} className="whitespace-pre">{word}</span>;
        return (
          <span key={idx} className="inline-block relative">
            {word.split("").map((char, cIdx) => (
              <span key={cIdx} className="char inline-block transition-none text-white/15">
                {char}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
};

export function Landing() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Reveal (Time based)
      gsap.from(".hero-elem", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.1,
      });

      // 2. Text Scrubbing (Scroll based)
      const scrubs = gsap.utils.toArray<HTMLElement>(".scrub-text");
      scrubs.forEach(scrub => {
        const chars = scrub.querySelectorAll('.char');
        gsap.to(chars, {
          color: "#ffffff",
          stagger: 0.05,
          scrollTrigger: {
            trigger: scrub,
            start: "top 80%",
            end: "bottom 40%",
            scrub: true,
          }
        });
      });

      // 3. Cards Reveal & Disappear via ScrollTrigger
      const cards = gsap.utils.toArray<HTMLElement>(".reveal-card");
      cards.forEach(card => {
        const elements = card.querySelectorAll('.card-elem');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          }
        });
        
        // Structural card container animation (if it has visual background like in Section 3)
        if (card.classList.contains('glass-panel')) {
          tl.fromTo(card,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }
          );
        } else {
          // just a wrapper, fade it in quickly so children can do the heavy lifting
          gsap.set(card, { opacity: 1 });
        }
        
        // Lazy-load stagger headings and paragraphs separately
        if (elements.length > 0) {
          tl.fromTo(elements,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.25, ease: "power3.out" },
            card.classList.contains('glass-panel') ? "-=0.3" : 0
          );
        }
      });

      // 4. Subtle Mockup Parallax
      gsap.fromTo(".product-mockup",
        { y: 60 },
        {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: ".product-mockup-section",
            start: "top 90%",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] bg-cirqa-gold opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-100px 0px -100px 0px" }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9] font-medium tracking-tight text-white mb-8"
          >
            Not Everyone <br className="hidden md:block"/> Belongs.
          </motion.h1>
          
          <div className="hero-elem mb-12 max-w-2xl mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px 0px -100px 0px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl font-light tracking-wide leading-relaxed text-cirqa-muted"
            >
              A private, verified circle of India’s most exceptional individuals.
            </motion.p>
          </div>
          
          <div className="hero-elem flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/apply">
              <Button size="lg" className="w-full sm:w-auto px-10">
                Apply for Access
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto border border-cirqa-border mix-blend-difference">
                Member Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. POSITIONING / SOCIAL PROOF */}
      <section className="min-h-[90vh] flex flex-col justify-center py-24 border-t border-b border-cirqa-border/10 bg-cirqa-black/20 backdrop-blur-sm relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 text-center md:text-left h-full items-center">
          {[
            { title: "Review Cycle", desc: "Applications reviewed weekly by a private committee." },
            { title: "Select Access", desc: "Limited members across select Indian cities." },
            { title: "Highly Curated", desc: "Acceptance rate kept intentionally low." }
          ].map((item, i) => (
            <div key={i} className="reveal-card flex flex-col justify-center items-center md:items-start p-8 lg:p-12 h-full rounded-2xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5">
              <h3 className="card-elem text-xs uppercase tracking-widest text-cirqa-gold mb-6 font-semibold">{item.title}</h3>
              <p className="card-elem text-cirqa-muted font-light text-base md:text-lg leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT IS CIRQA */}
      <section className="min-h-[100vh] flex flex-col justify-center py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-24 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px 0px -100px 0px" }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight max-w-4xl mx-auto justify-center"
            >
              <SplitText>A Higher Standard.</SplitText>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "A Curated Network", desc: "No noise. Only vetted individuals." },
              { title: "Intentional Connections", desc: "No endless swiping. Only meaningful introductions." },
              { title: "Verified Profiles", desc: "Every member is reviewed manually before access." }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-100px 0px -100px 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel bg-cirqa-surface/40 p-8 md:p-12 rounded-2xl will-change-transform"
              >
                <div className="h-px w-12 bg-cirqa-gold mb-10" />                
                <h3 className="text-2xl font-serif mb-4 text-white">{feature.title}</h3>
                <p className="text-base text-cirqa-muted font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS & 5. PRODUCT PREVIEW */}
      <section className="product-mockup-section min-h-[100vh] flex flex-col justify-center py-16 px-6 bg-[#0a0a0a]/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          {/* Steps */}
          <div className="order-2 lg:order-1 space-y-20">
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-16">
              <SplitText>The Process</SplitText>
            </h2>
            <div className="space-y-16">
              {[
                { num: "01", title: "Apply", desc: "Submit your profile for review. We value exceptional backgrounds." },
                { num: "02", title: "Get Reviewed", desc: "Applications are evaluated by a private selection committee." },
                { num: "03", title: "Enter CIRQA", desc: "Access a curated, high-trust network of India's top percent." }
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  className="flex gap-8"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-100px 0px -100px 0px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "-100px 0px -100px 0px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.1 }}
                    className="text-sm font-serif text-cirqa-gold tracking-widest pt-1"
                  >
                    {step.num}
                  </motion.div>
                  <div className="border-l border-cirqa-border/50 pl-8 pb-8">
                    <motion.h4 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ margin: "-100px 0px -100px 0px" }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                      className="text-2xl font-medium mb-3 text-white"
                    >
                      {step.title}
                    </motion.h4>
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ margin: "-100px 0px -100px 0px" }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                      className="text-cirqa-muted text-base font-light max-w-sm leading-relaxed"
                    >
                      {step.desc}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Minimal Mockup Preview */}
          <div className="order-1 lg:order-2 relative aspect-[4/5] md:aspect-[3/4] w-full max-w-lg mx-auto product-mockup">
            {/* Glow */}
            <div className="absolute inset-0 bg-cirqa-gold opacity-10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="absolute inset-x-4 inset-y-0 glass-panel rounded-3xl p-8 flex flex-col justify-between overflow-hidden border border-white/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-3xl bg-cirqa-surface/60">
              {/* Fake Member Card */}
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10" />
                  <div className="px-4 py-1.5 rounded-full border border-cirqa-gold/30 text-cirqa-gold text-[10px] tracking-widest uppercase bg-cirqa-gold/5 flex gap-2 items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cirqa-gold absolute animate-pulse" />
                    <span className="pl-3">Verified</span>
                  </div>
                </div>
                <div className="space-y-3 mt-6">
                  <div className="h-8 w-3/4 bg-white/10 rounded-sm" />
                  <div className="h-4 w-1/2 bg-white/5 rounded-sm" />
                </div>
                <div className="flex gap-2 mt-8">
                  <div className="h-8 w-24 rounded-full border border-white/5 bg-white-[0.02]" />
                  <div className="h-8 w-28 rounded-full border border-white/5 bg-white-[0.02]" />
                </div>
                <div className="space-y-3 mt-10">
                  <div className="h-3 w-full bg-white/5 rounded-sm" />
                  <div className="h-3 w-full bg-white/5 rounded-sm" />
                  <div className="h-3 w-2/3 bg-white/5 rounded-sm" />
                </div>
              </div>
              
              {/* Fake action */}
              <div className="h-14 w-full rounded-sm bg-white/5 flex items-center justify-center border border-white/10 mt-auto hover:bg-white/10 transition-colors cursor-pointer">
                <div className="h-3 w-1/3 bg-white/20 rounded-sm" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SCARCITY & 7. FINAL CTA */}
      <section className="min-h-[100vh] flex flex-col justify-center py-16 px-6 text-center border-t border-cirqa-border/10 mix-blend-difference relative z-10 pointer-events-none">
        <div className="max-w-4xl mx-auto flex flex-col items-center pointer-events-auto">
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-medium mb-16 leading-tight text-white drop-shadow-[0_0_10px_rgba(0,0,0,1)]">
            <SplitText>
              We onboard a limited number of members each cycle. Most applications are waitlisted.
            </SplitText>
          </h2>
          
          <div className="reveal-card">
            <div className="card-elem relative drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
              <Link to="/apply">
                <Button size="lg" className="px-12 h-16 text-sm bg-white text-black hover:bg-gray-200">
                  Request Access
                </Button>
              </Link>
            </div>
            <p className="card-elem text-xs text-white/50 tracking-widest uppercase mt-8">Acceptance is not guaranteed</p>
          </div>
        </div>
      </section>
    </div>
  );
}
