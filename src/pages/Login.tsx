import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export function Login() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const emailInput = form.querySelector('input[type="email"]') as HTMLInputElement;
    const email = emailInput.value;

    try {
      // Check if user exists in Firestore 'users' collection
      const userRef = doc(db, "users", email);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        alert("Access Denied: You are not a registered member.");
        return;
      }

      const nameInput = form.querySelector('input[name="name"]') as HTMLInputElement;
      if (nameInput?.value) {
        localStorage.setItem("userName", nameInput.value);
        setUserName(nameInput.value);
      }
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Error verifying user:", error);
      alert("Verification failed. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm glass-panel p-8 sm:p-12 rounded-2xl">
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl mb-2">
            Welcome Back{userName ? `, ${userName}` : ""}
          </h1>
          <p className="text-sm text-cirqa-muted tracking-wide">Enter your private credentials.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-cirqa-muted">Full Name</label>
            <input 
              name="name"
              type="text"
              required
              defaultValue={userName}
              placeholder="John Doe"
              className="w-full bg-transparent border-b border-cirqa-border pb-3 text-sm focus:border-cirqa-gold outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-cirqa-muted">Email Address</label>
            <input 
              type="email" 
              required
              placeholder="member@example.com"
              className="w-full bg-transparent border-b border-cirqa-border pb-3 text-sm focus:border-cirqa-gold outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-cirqa-muted">Access Key</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full bg-transparent border-b border-cirqa-border pb-3 text-sm focus:border-cirqa-gold outline-none transition-colors"
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Authenticate
          </Button>
        </form>
      </div>
    </div>
  );
}
