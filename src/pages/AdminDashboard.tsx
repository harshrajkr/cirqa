import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const APPLICATIONS = [
  { id: 101, name: "Varun Desai", role: "VP Engineering", company: "Zomato", status: "pending" },
  { id: 102, name: "Sneha Rao", role: "Partner", company: "Matrix Partners", status: "pending" },
  { id: 103, name: "Aman Gupta", role: "Founder", company: "AudioCo", status: "waitlisted" },
];

const ADMIN_REQUESTS = [
  { id: 201, name: "Kabir Mathur", role: "Super Angel", reason: "Invited by founding team" },
];

const ADMINS = [
  { id: 1, name: "Rahul Sharma", role: "Chief Custodian", votes: 10, status: "active" },
  { id: 2, name: "Sneha Rao", role: "Moderator", votes: 9, status: "active" },
  { id: 3, name: "Varun Desai", role: "Moderator", votes: 8, status: "active" },
  { id: 4, name: "Aman Gupta", role: "Analyst", votes: 8, status: "active" },
  { id: 5, name: "Priya Rajan", role: "Moderator", votes: 7, status: "active" },
  { id: 6, name: "Vikram Singh", role: "Analyst", votes: 7, status: "active" },
  { id: 7, name: "Natasha Ali", role: "Moderator", votes: 6, status: "active" },
  { id: 8, name: "Rohan Mehta", role: "Analyst", votes: 5, status: "active" },
  { id: 9, name: "Kiran Patel", role: "Analyst", votes: 5, status: "active" },
  { id: 10, name: "Siddharth Jain", role: "Moderator", votes: 4, status: "active" },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("applications");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Map 0 -> windowHeight to 0 -> 1 progress
      const progress = Math.min(scrollY / (windowHeight * 0.5), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-[200vh] text-white">


      {/* Dynamic Command Center Heading */}
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none flex flex-col justify-center items-center z-40">
        <motion.h1 
          className="font-serif font-medium leading-[0.9] tracking-tight text-white drop-shadow-[0_0_30px_rgba(212,180,118,0.3)] text-center"
          style={{
            y: `-${scrollProgress * 42}vh`, // Linear translation upwards
            scale: 1 - scrollProgress * 0.60, // Linear scale from 1 down to 0.40 (10px+ larger than prev 0.25)
            fontSize: "clamp(3.5rem, 9vw, 7rem)",
            textShadow: "0 10px 50px rgba(212,180,118,0.4)",
            opacity: 1 // Never completely fades
          }}
        >
          Command Center
        </motion.h1>
      </div>

      {/* Hidden spacer to allow scroll down to tables */}
      <div className="h-[90vh]" />

      {/* Content wrapper that slides up */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 py-20 bg-cirqa-surface/90 backdrop-blur-xl rounded-t-[3rem] min-h-screen border-t border-cirqa-gold/30 shadow-[0_-20px_80px_rgba(0,0,0,0.9)]">
        
        <div className="flex border-b border-white/10 mb-12 overflow-x-auto no-scrollbar pt-8">
          {["applications", "members", "intro_requests", "admin_requests", "admins"].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-8 text-xs md:text-sm font-medium tracking-widest uppercase transition-colors relative whitespace-nowrap ${activeTab === tab ? "text-cirqa-gold" : "text-white/40 hover:text-white"}`}
            >
              {tab.replace("_", " ")}
              {activeTab === tab && (
                <motion.div layoutId="admin-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-cirqa-gold" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "applications" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {APPLICATIONS.map((app) => (
                  <Link 
                    to={`/admin/application/${app.id}`}
                    key={app.id} 
                    className="block group"
                  >
                    <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between items-start gap-6 border border-white/5 group-hover:border-cirqa-gold/40 group-hover:bg-cirqa-gold/[0.03] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(212,180,118,0.1)]">
                      <div className="w-full">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="font-serif text-3xl group-hover:text-cirqa-gold transition-colors">{app.name}</h3>
                          <span className={`px-3 py-1 rounded-full border text-[10px] tracking-widest uppercase ${app.status === 'pending' ? 'border-cirqa-gold/30 text-cirqa-gold bg-cirqa-gold/10' : 'border-white/20 text-white/50 bg-white/5'}`}>
                            {app.status}
                          </span>
                        </div>
                        <p className="text-sm text-cirqa-muted font-light tracking-wide">{app.role} at {app.company}</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs tracking-widest uppercase text-white/30 group-hover:text-cirqa-gold transition-colors w-full border-t border-white/5 pt-6 mt-2">
                        Review Application 
                        <svg className="w-4 h-4 ml-auto group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === "admin_requests" && (
              <div className="space-y-4">
                {ADMIN_REQUESTS.map((req) => (
                  <div key={req.id} className="glass-panel p-6 md:p-8 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-white/5 border-l-4 border-l-cirqa-gold">
                    <div>
                      <h3 className="font-serif text-2xl text-white mb-2">{req.name}</h3>
                      <p className="text-sm text-cirqa-muted font-light tracking-wide mb-1">Target Role: {req.role}</p>
                      <p className="text-xs text-white/40 italic">Note: {req.reason}</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                      <button className="px-6 py-2 text-xs uppercase tracking-widest border border-white/20 hover:border-red-500/50 hover:bg-red-500/10 text-white/60 hover:text-red-400 transition-colors rounded">Deny</button>
                      <button className="px-6 py-2 text-xs uppercase tracking-widest border border-cirqa-gold/50 hover:bg-cirqa-gold text-cirqa-gold hover:text-black transition-colors rounded">Promote to Admin</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "admins" && (
              <div className="space-y-4">
                <div className="mb-8 p-6 bg-cirqa-gold/5 border border-cirqa-gold/20 rounded-xl">
                  <h3 className="font-serif text-2xl text-cirqa-gold mb-2">Council of Ten</h3>
                  <p className="text-cirqa-muted text-sm font-light">Only exactly 10 administrators may exist at any time. Elevation requires persistent voting by the existing council members.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ADMINS.slice(0, 10).map((admin) => (
                    <div key={admin.id} className="glass-panel p-6 rounded-xl flex flex-col justify-between items-start gap-4 border border-white/5">
                      <div className="flex justify-between items-center w-full">
                        <h3 className="font-serif text-xl text-white">{admin.name}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] tracking-widest uppercase text-cirqa-gold">{admin.votes}/10 Votes</span>
                          <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-cirqa-gold" style={{ width: `${(admin.votes / 10) * 100}%` }} />
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between items-end w-full">
                        <p className="text-sm text-cirqa-muted font-light tracking-wide">{admin.role}</p>
                        <button className="text-[10px] tracking-widest uppercase text-white/30 hover:text-white transition-colors border border-white/10 hover:border-white/40 px-3 py-1 rounded">
                          Manage
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "members" && (
              <div className="glass-panel p-20 rounded-2xl border border-white/5 text-center bg-white/[0.01]">
                <h3 className="font-serif text-3xl text-white mb-4">Member Directory</h3>
                <p className="text-cirqa-muted font-light">Network database is encrypted and loading securely.</p>
              </div>
            )}

            {activeTab === "intro_requests" && (
              <div className="glass-panel p-20 rounded-2xl border border-white/5 text-center bg-white/[0.01]">
                <h3 className="font-serif text-3xl text-white mb-4">Introduction Queue</h3>
                <p className="text-cirqa-muted font-light">Review pending connections between members.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
