import React, { useState, useEffect } from 'react';

export const ConversionManager = () => {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [activeExperiment, setActiveExperiment] = useState('A'); // 'A' or 'B'
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // A/B Test Initialization: Assign experiment group on first visit
    const group = localStorage.getItem('ab_test_group') || (Math.random() > 0.5 ? 'A' : 'B');
    localStorage.setItem('ab_test_group', group);
    setActiveExperiment(group);

    // Exit-Intent Detection
    const handleMouseOut = (e) => {
      if (e.clientY <= 0) {
        setShowExitPopup(true);
      }
    };

    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    
    // Simulate API Call to Lead Capture
    try {
      console.log(`Capturing lead: ${email} | Group: ${activeExperiment}`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowExitPopup(false);
      setEmail('');
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!showExitPopup) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-10 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>
        
        <h3 className="text-3xl font-extrabold text-slate-900 mb-4">
          {activeExperiment === 'A' 
            ? "Your Niche Potential is Higher Than You Think." 
            : "The Invisible Leak in Your Ad Spend."}
        </h3>
        
        <p className="text-slate-600 mb-8 text-lg">
          Grab our <span className="font-bold text-slate-900">CPM Mastery PDF</span> for free and start dominating your niche today.
        </p>
        
        <div className="space-y-3">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your best email..." 
            className="w-full px-6 py-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button 
            onClick={handleSubscribe}
            disabled={isSubmitting}
            className={`w-full ${isSubmitting ? 'bg-slate-400' : 'bg-amber-500 hover:bg-amber-600'} text-white py-4 rounded-xl font-bold text-lg transition`}
          >
            {isSubmitting ? 'Processing...' : 'Get the Mastery PDF →'}
          </button>
        </div>

        <button 
          onClick={() => setShowExitPopup(false)}
          className="mt-6 text-slate-400 text-sm hover:text-slate-600 transition underline"
        >
          I'll pass for now
        </button>
      </div>
    </div>
  );
};
