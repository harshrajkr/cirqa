import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

// Fake DB fetch
const APPLICATIONS = [
  { id: 101, name: "Varun Desai", role: "VP Engineering", company: "Zomato", status: "pending", details: "Led a team of 400 engineers. Looking for peers in consumer tech." },
  { id: 102, name: "Sneha Rao", role: "Partner", company: "Matrix Partners", status: "pending", details: "Investing in D2C. Want to connect with early stage consumer founders." },
  { id: 103, name: "Aman Gupta", role: "Founder", company: "AudioCo", status: "waitlisted", details: "Building hardware for India. Looking for manufacturing connections." },
];

export function AdminAppDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const app = APPLICATIONS.find(a => a.id === Number(id)) || APPLICATIONS[0];

  const handleAction = (action: string) => {
    // Fake API call
    console.log(`Action ${action} taken on ${app.id}`);
    navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen relative bg-cirqa-black py-32 px-6">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-cirqa-gold opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <button 
          onClick={() => navigate("/admin/dashboard")} 
          className="text-xs tracking-widest uppercase text-cirqa-muted hover:text-white flex items-center gap-2 mb-12 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Command Center
        </button>

        <div className="glass-panel p-10 md:p-14 rounded-2xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-10 mb-10">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl text-white mb-2">{app.name}</h1>
              <p className="text-cirqa-muted text-lg font-light">{app.role} at <span className="text-white">{app.company}</span></p>
            </div>
            <div className="px-4 py-2 opacity-80 rounded-full border border-cirqa-gold/30 text-cirqa-gold text-[10px] tracking-widest uppercase bg-cirqa-gold/10">
              Status: {app.status}
            </div>
          </div>

          <div className="space-y-12">
            <section>
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">Application Details</h3>
              <p className="text-white font-light leading-relaxed text-lg bg-white/5 p-6 rounded-lg border border-white/5">
                "{app.details}"
              </p>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Location</h3>
                <p className="text-white font-light">India</p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Links</h3>
                <a href="#" className="text-cirqa-gold hover:underline font-light block mb-1">LinkedIn Profile</a>
              </div>
            </section>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-4 mt-16 pt-10 border-t border-white/10">
            <Button variant="ghost" onClick={() => handleAction('reject')} className="text-red-400 hover:text-red-300 hover:bg-red-900/20 border border-transparent hover:border-red-900/50">
              Reject
            </Button>
            <Button variant="outline" onClick={() => handleAction('waitlist')} className="border-white/20 hover:border-white/40 hover:bg-white/5">
              Waitlist
            </Button>
            <Button onClick={() => handleAction('approve')} className="bg-cirqa-gold text-black hover:bg-white border-none px-8 shadow-[0_0_20px_rgba(212,180,118,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all">
              Approve Member
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
