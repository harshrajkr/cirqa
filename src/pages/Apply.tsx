import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/Button";

const QUESTIONS = [
  { id: 'name', type: 'text', label: "What is your full name?", placeholder: "e.g. Rahul Sharma" },
  { id: 'email', type: 'email', label: "What is your email address?", placeholder: "rahul@example.com" },
  { id: 'phone', type: 'tel', label: "Your phone number?", placeholder: "+91" },
  { id: 'city', type: 'text', label: "Which city are you based in?", placeholder: "e.g. Mumbai, Bangalore" },
  { id: 'profession', type: 'text', label: "What is your primary profession?", placeholder: "Founder, Partner, Creator..." },
  { id: 'company', type: 'text', label: "Your Company or Brand name?", placeholder: "Acme Corp" },
  { id: 'income', type: 'select', label: "Annual Income Range", options: ['₹30L - ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹5Cr', '₹5Cr+'] },
  { id: 'linkedin', type: 'text', label: "LinkedIn Profile Link", placeholder: "https://linkedin.com/in/..." },
  { id: 'instagram', type: 'text', label: "Instagram Handle (Optional)", placeholder: "@handle" },
  { id: 'exceptional', type: 'textarea', label: "What makes you exceptional?", placeholder: "Tell us about a defining achievement..." },
  { id: 'why', type: 'textarea', label: "Why do you want to join CIRQA?", placeholder: "What are you looking for in this private circle?" },
  { id: 'referral', type: 'text', label: "Referral Code (Optional)", placeholder: "e.g. CRQ-XYZ" }
];

const slideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 30 : -30,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    y: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    y: direction < 0 ? 30 : -30,
    opacity: 0,
  }),
};

export function Apply() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  // Use a tiny delay when unmounting to allow the ring to return completely if leaving page
  useEffect(() => {
    return () => {
      window.dispatchEvent(new Event('cirqa-input-blur'));
    };
  }, []);

  const nextStep = () => {
    const q = QUESTIONS[step];
    const val = formData[q.id] || "";
    
    // Simple validation: check if required (or if we want all to be required)
    if (!val && q.id !== 'instagram' && q.id !== 'referral') {
       setError(`Please fill out ${q.label.toLowerCase()}`);
       return;
    }
    setError(null);

    if (step < QUESTIONS.length - 1) {
      setDirection(1);
      setStep(step + 1);
    } else {
      setSubmitted(true);
      window.dispatchEvent(new Event('cirqa-input-blur'));
    }
  };

  const handleInputChange = (value: string) => {
    setFormData(prev => ({ ...prev, [QUESTIONS[step].id]: value }));
  };

  const prevStep = () => {
    if (step > 0) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const triggerFocus = () => window.dispatchEvent(new Event('cirqa-input-focus'));
  const triggerBlur = () => window.dispatchEvent(new Event('cirqa-input-blur'));

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md"
        >
          <div className="w-16 h-16 rounded-full border border-cirqa-gold mx-auto flex items-center justify-center mb-8 text-cirqa-gold">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4">Application Received.</h2>
          <p className="text-cirqa-muted font-light leading-relaxed">
            CIRQA reviews applications on a rolling basis. <br />
            You will be notified if selected.
          </p>
        </motion.div>
      </div>
    );
  }

  const q = QUESTIONS[step];

  return (
    <div className="max-w-2xl mx-auto px-6 py-32 min-h-screen flex flex-col justify-center">
      {/* Progress */}
      <div className="mb-12">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-cirqa-gold transition-all duration-500 ease-out" 
            style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>
        <div className="text-xs text-cirqa-muted tracking-widest uppercase mt-4 text-right">
          Question {step + 1} of {QUESTIONS.length}
        </div>
      </div>

      {/* Form Content */}
      <div className="relative min-h-[160px] flex items-center">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full absolute left-0"
          >
            <label className="block text-2xl md:text-4xl font-serif font-bold text-white mb-8">
              {q.label}
            </label>

            {q.type === 'select' ? (
              <select 
                onFocus={triggerFocus}
                onBlur={triggerBlur}
                className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl md:text-2xl text-white focus:border-cirqa-gold outline-none appearance-none cursor-pointer font-bold transition-colors"
                value={formData[q.id] || ""}
                onChange={(e) => handleInputChange(e.target.value)}
              >
                <option value="" disabled className="bg-cirqa-surface text-cirqa-muted font-normal">Select range</option>
                {q.options?.map(opt => (
                  <option key={opt} value={opt} className="bg-cirqa-surface font-normal">{opt}</option>
                ))}
              </select>
            ) : q.type === 'textarea' ? (
              <textarea 
                onFocus={triggerFocus}
                onBlur={triggerBlur}
                placeholder={q.placeholder}
                rows={3}
                className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl md:text-2xl text-white focus:border-cirqa-gold outline-none resize-none font-bold placeholder:font-normal placeholder:text-white/20 transition-colors"
                value={formData[q.id] || ""}
                onChange={(e) => handleInputChange(e.target.value)}
              />
            ) : (
              <input 
                type={q.type}
                onFocus={triggerFocus}
                onBlur={triggerBlur}
                placeholder={q.placeholder}
                value={formData[q.id] || ""}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    nextStep();
                  }
                }}
                className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl md:text-2xl text-white focus:border-cirqa-gold outline-none font-bold placeholder:font-normal placeholder:text-white/20 transition-colors"
              />
            )}
            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-16 pt-8">
        <Button 
          variant="ghost" 
          onClick={prevStep}
          className={step === 0 ? "invisible" : ""}
        >
          Back
        </Button>
        <Button onClick={nextStep} className="px-12 py-6 text-lg font-bold">
          {step === QUESTIONS.length - 1 ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}
