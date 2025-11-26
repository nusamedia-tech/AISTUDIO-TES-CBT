import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import ConfigScreen from './components/ConfigScreen';
import ExamBrowser from './components/ExamBrowser';
import { AppState, ExamConfig } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.SPLASH);
  const [config, setConfig] = useState<ExamConfig | null>(null);

  const handleSplashComplete = () => {
    setAppState(AppState.CONFIG);
  };

  const handleStartExam = (newConfig: ExamConfig) => {
    setConfig(newConfig);
    setAppState(AppState.EXAM);
  };

  const handleExitExam = () => {
    setAppState(AppState.CONFIG);
    setConfig(null);
  };

  return (
    <div className="antialiased min-h-screen font-sans bg-slate-900">
      {appState === AppState.SPLASH && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      
      {appState === AppState.CONFIG && (
        <ConfigScreen onStartExam={handleStartExam} />
      )}
      
      {appState === AppState.EXAM && config && (
        <ExamBrowser config={config} onExit={handleExitExam} />
      )}
    </div>
  );
}

export default App;
