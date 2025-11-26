import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ExamConfig } from '../types';
import { AlertOctagon, XCircle, RefreshCw, Maximize, Lock } from 'lucide-react';
import { generateMotivation } from '../services/geminiService';

interface ExamBrowserProps {
  config: ExamConfig;
  onExit: () => void;
}

const ExamBrowser: React.FC<ExamBrowserProps> = ({ config, onExit }) => {
  const [warnings, setWarnings] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [motivation, setMotivation] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Initialize Exam Session
  useEffect(() => {
    const initSession = async () => {
      // 1. Get motivation from AI
      const msg = await generateMotivation(config.studentName);
      setMotivation(msg);
      setLoading(false);

      // 2. Request Fullscreen (Lockdown Simulation)
      enterFullscreen();
    };

    initSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enterFullscreen = () => {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable full-screen mode:", err);
      });
    }
  };

  // Monitor Window Focus/Visibility (Anti-Cheat Simulation)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleViolation("App switched or minimized");
      }
    };

    const handleBlur = () => {
        // Only trigger warning if not interacting with iframe (hard to detect perfectly in web)
        // Using document.hidden is more reliable for app switching
    };
    
    // Prevent Context Menu
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("blur", handleBlur);
    };
  }, [warnings]);

  const handleViolation = (reason: string) => {
    setWarnings(prev => {
      const newCount = prev + 1;
      if (newCount >= 3) {
        setIsLocked(true);
      }
      return newCount;
    });
    alert(`SECURITY WARNING ${warnings + 1}/3: ${reason}. \nDo not leave this screen!`);
  };

  const handleManualExit = () => {
      if(window.confirm("Are you sure you want to quit the exam? This will be logged.")) {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          }
          onExit();
      }
  };

  if (loading) {
     return (
        <div className="fixed inset-0 bg-slate-900 flex items-center justify-center text-white">
            <div className="text-center animate-pulse">
                <Lock className="mx-auto mb-4 text-blue-500" size={48} />
                <h2 className="text-xl">Securing Environment...</h2>
            </div>
        </div>
     );
  }

  if (isLocked) {
    return (
      <div className="fixed inset-0 z-50 bg-red-950 flex flex-col items-center justify-center text-white p-8 text-center">
        <AlertOctagon size={80} className="text-red-500 mb-6" />
        <h1 className="text-4xl font-bold mb-4">EXAM LOCKED</h1>
        <p className="text-xl mb-8 text-red-200">
          You have exceeded the maximum number of security violations ({warnings}/3).
          Your session has been suspended.
        </p>
        <p className="mb-8 bg-black/30 p-4 rounded text-mono">
            Student: {config.studentName}<br/>
            Session ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
        </p>
        <button 
            onClick={onExit}
            className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition-colors"
        >
            Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-white overflow-hidden">
      {/* Top Bar (Simulated Locked Header) */}
      <div className="bg-slate-900 text-white p-3 flex justify-between items-center shrink-0 border-b border-slate-700 shadow-md z-40">
        <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${warnings > 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                <div className={`w-2 h-2 rounded-full ${warnings > 0 ? 'bg-red-500' : 'bg-green-500'} animate-pulse`} />
                {warnings === 0 ? 'SECURE' : `WARNINGS: ${warnings}/3`}
            </div>
            <span className="text-slate-400 text-sm hidden sm:block truncate max-w-[200px]">
                {config.url}
            </span>
        </div>
        
        <div className="flex items-center gap-2">
           <button onClick={enterFullscreen} className="p-2 hover:bg-slate-800 rounded-full text-slate-400" title="Re-force Fullscreen">
                <Maximize size={18} />
           </button>
           <button onClick={() => iframeRef.current?.contentWindow?.location.reload()} className="p-2 hover:bg-slate-800 rounded-full text-slate-400" title="Reload Page">
                <RefreshCw size={18} />
           </button>
           <button onClick={handleManualExit} className="ml-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all">
                <XCircle size={14} /> EXIT
           </button>
        </div>
      </div>

      {/* Motivation Banner (Temporary) */}
      <div className="bg-blue-600 text-white text-xs py-1 px-4 text-center font-medium shadow-inner z-30">
        AI Proctor Message: {motivation}
      </div>

      {/* Webview Container */}
      <div className="flex-1 relative bg-slate-100">
        <iframe
            ref={iframeRef}
            src={config.url}
            title="Exam Content"
            className="absolute inset-0 w-full h-full border-0"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
            referrerPolicy="no-referrer"
        />
        {/* Overlay to show when loading or if iframe fails (optional aesthetic) */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center text-slate-400">
            Loading {config.url}...
        </div>
      </div>
    </div>
  );
};

export default ExamBrowser;
