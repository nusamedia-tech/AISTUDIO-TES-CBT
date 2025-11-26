import React, { useState } from 'react';
import { ExamConfig } from '../types';
import { Globe, User, ArrowRight, AlertTriangle } from 'lucide-react';

interface ConfigScreenProps {
  onStartExam: (config: ExamConfig) => void;
}

const ConfigScreen: React.FC<ConfigScreenProps> = ({ onStartExam }) => {
  const [url, setUrl] = useState('https://www.wikipedia.org'); // Default for demo
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError('URL must start with http:// or https://');
      return;
    }

    if (name.length < 2) {
      setError('Please enter a valid student name.');
      return;
    }

    onStartExam({ url, studentName: name });
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Exam Configuration</h2>
          <p className="text-slate-400 text-sm">Enter the exam server details provided by your proctor.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-blue-400 uppercase tracking-wider ml-1">Student Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-slate-500" size={18} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-blue-400 uppercase tracking-wider ml-1">Server URL / Domain</label>
            <div className="relative">
              <Globe className="absolute left-3 top-3.5 text-slate-500" size={18} />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="https://exam.domain.com"
                required
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-1 ml-1">Ensure the protocol (https://) is included.</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-900/30 border border-red-800 text-red-300 p-3 rounded-lg text-sm">
              <AlertTriangle size={16} />
              {error}
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Enter Exam Mode
              <ArrowRight size={20} />
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-600">
            By entering, your screen will be locked. Exiting or switching apps will be recorded as a violation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfigScreen;
