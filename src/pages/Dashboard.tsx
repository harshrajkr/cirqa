import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/Button";
import { db, auth } from "../lib/firebase";
import { collection, addDoc, query, where, onSnapshot, doc, updateDoc, getDoc } from "firebase/firestore";
import { triggerError } from "../lib/error";

interface ReferredMember {
  id: string;
  name: string;
  role: string;
  company: string;
  code: string;
  expiresAt: number;
  status: 'pending' | 'waitlisted' | 'approved' | 'expired';
}

const ReferralTimer = ({ expiresAt }: { expiresAt: number }) => {
  const [timeLeft, setTimeLeft] = useState(expiresAt - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(expiresAt - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [expiresAt]);

  if (timeLeft <= 0) return <span className="text-[10px] text-red-500 uppercase">Expired</span>;
  
  const minutes = Math.floor((timeLeft / 1000) / 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  return <span className="text-[10px] text-cirqa-gold font-mono">{minutes}m {seconds}s left</span>;
};

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("referrals");
  const [referredMembers, setReferredMembers] = useState<ReferredMember[]>([]);
  const [newReferral, setNewReferral] = useState({ name: "", role: "", company: "" });
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [profile, setProfile] = useState({ name: "", role: "", company: "", bio: "" });
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const handlePicUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !auth.currentUser) return;
    
    // Simulate converting to base64 for local preview
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Pic = reader.result as string;
      setProfilePic(base64Pic);
      
      // Save to Firestore
      try {
        const userRef = doc(db, "users", auth.currentUser!.email!);
        await updateDoc(userRef, { profilePic: base64Pic });
      } catch (e) {
        triggerError("Error saving profile picture.");
        console.error("Error saving profile picture:", e);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        // User is signed in
      } else {
        // User is signed out
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!auth.currentUser) return;
    
    // Fetch profile data
    const fetchProfile = async () => {
        try {
            const userRef = doc(db, "users", auth.currentUser!.email!);
            const docSnap = await getDoc(userRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setProfilePic(data.profilePic || null);
                setProfile({
                    name: data.name || "",
                    role: data.role || "",
                    company: data.company || "",
                    bio: data.bio || ""
                });
            }
        } catch (e) {
            triggerError("Error fetching profile.");
            console.error("Error fetching profile:", e);
        }
    };
    fetchProfile();

    const q = query(collection(db, "referrals"), where("referrerUid", "==", auth.currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ReferredMember));
      setReferredMembers(data);

      // Automatically expire pending referrals
      data.forEach(async (member) => {
        if (member.status === 'pending' && Date.now() > member.expiresAt) {
          try {
            await updateDoc(doc(db, "referrals", member.id), { status: 'expired' });
          } catch (e) {
            console.error("Error expiring referral:", e);
          }
        }
      });
    });
    return () => unsubscribe();
  }, [auth.currentUser]);

  const saveProfile = async () => {
    try {
        const userRef = doc(db, "users", auth.currentUser!.email!);
        await updateDoc(userRef, profile);
        setIsEditingProfile(false);
    } catch (e) {
        triggerError("Error saving profile details.");
        console.error("Error saving profile:", e);
    }
  };

  const generateReferral = async () => {
    // Check if auth.currentUser is available
    if (!auth.currentUser) {
        triggerError("User not authenticated. Please log in.");
        return;
    }
    
    // Check if referral inputs are filled
    if (!newReferral.name || !newReferral.role || !newReferral.company) {
        triggerError("Please fill out all referral details.");
        return;
    }
    
    const userName = localStorage.getItem("userName") || "USER";
    const randomStr = Math.random().toString(36).substring(2, 7).toUpperCase();
    const code = `${userName.replace(/\s+/g, '-').toUpperCase()}-${newReferral.name.replace(/\s+/g, '-').toUpperCase()}-${randomStr}`;
    
    const referralData = {
      referrerUid: auth.currentUser.uid,
      ...newReferral,
      code,
      expiresAt: Date.now() + 3600000, // +1 hour
      status: 'pending'
    };
    
    try {
        await addDoc(collection(db, "referrals"), referralData);
        setGeneratedCode(code);
        setNewReferral({ name: "", role: "", company: "" });
    } catch (e) {
        triggerError("Error saving referral. Please try again.");
        console.error("Error saving referral:", e);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-24">
      {/* Dashboard Nav */}
      <div className="flex border-b border-cirqa-border mb-12">
        <button 
          onClick={() => setActiveTab("referrals")}
          className={`pb-4 px-4 text-sm font-medium tracking-wide uppercase transition-colors relative ${activeTab === "referrals" ? "text-cirqa-gold" : "text-cirqa-muted hover:text-white"}`}
        >
          Referrals
          {activeTab === "referrals" && (
            <motion.div layoutId="dash-tab" className="absolute bottom-0 left-0 right-0 h-[1px] bg-cirqa-gold" />
          )}
        </button>
        <button 
          onClick={() => setActiveTab("profile")}
          className={`pb-4 px-4 text-sm font-medium tracking-wide uppercase transition-colors relative ${activeTab === "profile" ? "text-cirqa-gold" : "text-cirqa-muted hover:text-white"}`}
        >
          My Profile
          {activeTab === "profile" && (
            <motion.div layoutId="dash-tab" className="absolute bottom-0 left-0 right-0 h-[1px] bg-cirqa-gold" />
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "referrals" ? (
          <motion.div
            key="referrals"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="font-serif text-xl mb-4">Generate Referral</h3>
              <p className="text-sm text-cirqa-muted mb-6">Create a new referral link valid for 1 hour.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                 <input placeholder="Person's Name" className="bg-transparent border border-cirqa-border p-2 rounded text-sm outline-none" value={newReferral.name} onChange={e => setNewReferral({...newReferral, name: e.target.value})} />
                 <input placeholder="Role" className="bg-transparent border border-cirqa-border p-2 rounded text-sm outline-none" value={newReferral.role} onChange={e => setNewReferral({...newReferral, role: e.target.value})} />
                 <input placeholder="Company" className="bg-transparent border border-cirqa-border p-2 rounded text-sm outline-none" value={newReferral.company} onChange={e => setNewReferral({...newReferral, company: e.target.value})} />
              </div>
              <Button onClick={generateReferral}>Generate Referral Code</Button>
              {generatedCode && (
                <div className="mt-4 p-4 bg-cirqa-gold/10 border border-cirqa-gold rounded text-cirqa-gold font-mono text-sm break-all flex items-center justify-between">
                  <span>Code: {generatedCode}</span>
                  <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(generatedCode)}>Copy</Button>
                </div>
              )}
            </div>
            {/* List of referred people */}
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="font-serif text-xl mb-6">Referred Members</h3>
              {referredMembers.length === 0 ? (
                <p className="text-sm text-cirqa-muted">No referrals generated yet.</p>
              ) : (
                <div className="space-y-4">
                  {referredMembers.map(m => (
                    <div key={m.id} className="flex justify-between items-center p-4 border border-cirqa-border rounded-lg">
                      <div>
                        <p className="font-medium text-white">{m.name}</p>
                        <p className="text-xs text-cirqa-muted">{m.role} @ {m.company}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-mono text-cirqa-gold">{m.code}</p>
                        {m.status === 'expired' ? (
                          <p className="text-[10px] uppercase text-red-500">Expired</p>
                        ) : m.status === 'pending' && Date.now() > m.expiresAt ? (
                           <p className="text-[10px] uppercase text-red-500">Expired</p>
                        ) : (
                          <>
                            <p className="text-[10px] uppercase text-white">{m.status}</p>
                            {m.status === 'pending' && <ReferralTimer expiresAt={m.expiresAt} />}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-2xl"
          >
            <div className="glass-panel p-10 rounded-2xl">
              <div className="flex items-center gap-8 mb-10 pb-10 border-b border-cirqa-border">
                <input type="file" id="profile-pic" className="hidden" accept="image/*" onChange={handlePicUpload} />
                {profilePic ? (
                  <label htmlFor="profile-pic" className="cursor-pointer hover:opacity-80 transition-opacity">
                    <img src={profilePic} alt="Profile" className="w-24 h-24 rounded-full border border-cirqa-gold object-cover" />
                  </label>
                ) : (
                  <label htmlFor="profile-pic" className="w-24 h-24 rounded-full bg-cirqa-surface border border-cirqa-gold flex items-center justify-center text-3xl font-serif text-cirqa-gold shadow-[0_0_30px_rgba(193,160,99,0.1)] cursor-pointer hover:opacity-80 transition-opacity">
                    {profile.name[0] || 'JD'}
                  </label>
                )}
                <div className="flex-grow">
                  {isEditingProfile ? (
                     <input className="font-serif text-2xl bg-transparent border-b border-cirqa-border w-full outline-none" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                  ) : (
                    <h2 className="font-serif text-2xl">{profile.name || "Enter Name"}</h2>
                  )}
                  {isEditingProfile ? (
                     <input className="text-sm mt-1 bg-transparent border-b border-cirqa-border w-full outline-none" value={`${profile.role} at ${profile.company}`} onChange={e => {
                        const parts = e.target.value.split(' at ');
                        setProfile({...profile, role: parts[0], company: parts[1] || ''});
                     }} />
                  ) : (
                    <p className="text-sm text-cirqa-muted mt-1">{profile.role} at {profile.company || "Enter Company"}</p>
                  )}
                </div>
              </div>
              <div className="space-y-6">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-cirqa-muted">Email</label>
                    <p className="text-white mt-1">{auth.currentUser?.email}</p>
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-cirqa-muted">Introduction</label>
                    {isEditingProfile ? (
                        <textarea 
                          className="w-full bg-transparent border border-cirqa-border p-3 mt-1 rounded text-sm focus:border-cirqa-gold outline-none transition-colors"
                          rows={4}
                          value={profile.bio}
                          onChange={e => setProfile({...profile, bio: e.target.value})}
                        />
                    ) : (
                        <p className="text-white mt-1">{profile.bio || "No introduction provided."}</p>
                    )}
                 </div>
                 <Button onClick={isEditingProfile ? saveProfile : () => setIsEditingProfile(true)}>
                    {isEditingProfile ? "Save Profile" : "Edit Profile"}
                 </Button>
                 {isEditingProfile && <Button variant="ghost" onClick={() => setIsEditingProfile(false)}>Cancel</Button>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
