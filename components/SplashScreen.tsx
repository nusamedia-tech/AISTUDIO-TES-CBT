import React, { useEffect, useState } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-900 text-white z-50">
      <div className="relative">
        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
        <ShieldCheck size={80} className="text-blue-400 mb-6 relative z-10" />
      </div>
      
      <h1 className="text-3xl font-bold tracking-wider mb-2">SECURE CBT</h1>
      <p className="text-slate-400 text-sm tracking-widest uppercase mb-8">Exam Environment v1.0</p>

      {loading && (
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="animate-spin text-blue-500" size={32} />
          <span className="text-xs text-slate-500">Initializing Security Protocols...</span>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;
