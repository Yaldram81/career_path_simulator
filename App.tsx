
import React, { useState, useCallback } from 'react';
import { GameState, ActionType } from './types';
import { INITIAL_SKILLS, INITIAL_JOB } from './constants';
import { processTurn } from './services/gameEngine';
import StatCard from './components/StatCard';
import DecisionPanel from './components/DecisionPanel';
import SkillTracker from './components/SkillTracker';
import CareerTimeline from './components/CareerTimeline';
import AnalyticsTab from './components/AnalyticsTab';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    day: 1,
    name: 'Adventurer',
    currentJob: INITIAL_JOB,
    skills: INITIAL_SKILLS,
    stats: {
      day: 1,
      burnout: 10,
      satisfaction: 70,
      energy: 100,
      reputation: 50,
      salary: INITIAL_JOB.salary,
    },
    history: [{
      day: 1,
      burnout: 10,
      satisfaction: 70,
      energy: 100,
      reputation: 50,
      salary: INITIAL_JOB.salary,
    }],
    timeline: [
      { day: 1, type: 'milestone', title: 'Career Start', description: `Started as a ${INITIAL_JOB.title} at ${INITIAL_JOB.company}` }
    ],
    notifications: [],
    achievements: [],
  });

  const handleAction = useCallback((type: ActionType, payload?: any) => {
    setGameState(prev => processTurn(prev, type, payload));
  }, []);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-100">
            CP
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">Career Path Pro</h1>
            <p className="text-xs text-slate-400 font-medium tracking-tight uppercase">Day {gameState.day} • {gameState.currentJob.title}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'dashboard' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Simulator
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'analytics' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Analytics
            </button>
          </nav>
          
          <div className="flex flex-col items-end">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Monthly Income</span>
             <span className="text-lg font-black text-emerald-600">${(gameState.stats.salary / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar / Left Column */}
        <div className="lg:col-span-3 space-y-6">
          <SkillTracker skills={gameState.skills} currentDay={gameState.day} />
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {gameState.achievements.length > 0 ? gameState.achievements.map((acc, idx) => (
                <span key={idx} className="bg-amber-100 text-amber-700 text-[10px] font-black px-2 py-1 rounded uppercase border border-amber-200 shadow-sm">
                  🏆 {acc}
                </span>
              )) : (
                <p className="text-xs text-slate-400 italic">No achievements yet...</p>
              )}
            </div>
          </div>
          <CareerTimeline timeline={gameState.timeline} />
        </div>

        {/* Central Dashboard */}
        <div className="lg:col-span-9 space-y-8">
          {/* Main Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            <StatCard 
              label="Energy" 
              value={`${gameState.stats.energy}%`} 
              icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              color={gameState.stats.energy < 30 ? 'red' : 'yellow'}
            />
            <StatCard 
              label="Burnout" 
              value={`${gameState.stats.burnout}%`} 
              icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.98 7.98 0 01-2.343 5.657z" /></svg>}
              color={gameState.stats.burnout > 70 ? 'red' : 'blue'}
            />
            <StatCard 
              label="Happiness" 
              value={`${gameState.stats.satisfaction}%`} 
              icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              color="green"
            />
            <StatCard 
              label="Reputation" 
              value={gameState.stats.reputation} 
              icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>}
              color="purple"
            />
            <StatCard 
              label="Annual Pay" 
              value={`$${(gameState.stats.salary / 1000).toFixed(0)}k`} 
              icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              color="blue"
            />
          </div>

          {activeTab === 'dashboard' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Daily Summary Card */}
              <div className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white p-6 rounded-2xl shadow-xl shadow-blue-200/50">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black mb-1">Morning Summary — Day {gameState.day}</h2>
                    <p className="text-blue-100 text-sm opacity-90">Ready for today's professional challenges?</p>
                  </div>
                  <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mb-1">Target Skill</p>
                    <p className="text-sm font-bold">Lvl 50 Coding required for next promotion</p>
                  </div>
                </div>
              </div>

              <DecisionPanel 
                skills={gameState.skills} 
                onAction={handleAction} 
                energy={gameState.stats.energy} 
              />
              
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-black bg-blue-100 text-blue-600 px-2 py-1 rounded">COMPANY PORTAL</span>
                      <h3 className="text-lg font-bold text-slate-800">{gameState.currentJob.company}</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">"{gameState.currentJob.description}"</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Role Level</span>
                        <span className="text-sm font-bold text-slate-700">Tier {gameState.currentJob.level}</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Satisfaction</span>
                        <span className="text-sm font-bold text-slate-700">{gameState.stats.satisfaction > 70 ? 'High' : 'Stable'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 flex items-center justify-between p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-xs font-bold text-blue-700">Connected to Corporate Servers</span>
                    </div>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">v2.4 Stable</span>
                  </div>
                </div>

                <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg flex flex-col relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 relative z-10">
                    <span className="text-xl">🔔</span> Action Log
                  </h3>
                  <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2 max-h-[300px] relative z-10">
                    {gameState.notifications.length === 0 ? (
                      <p className="text-slate-500 text-sm italic">System initializing...</p>
                    ) : (
                      gameState.notifications.map(n => (
                        <div key={n.id} className={`border-l-4 ${n.type === 'error' ? 'border-red-500' : n.type === 'warning' ? 'border-amber-500' : 'border-indigo-500'} pl-4 py-2 bg-white/5 rounded-r-lg hover:bg-white/10 transition-colors`}>
                          <p className="text-[10px] text-slate-500 mb-1 font-bold">{n.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                          <p className="text-sm font-medium leading-tight">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <AnalyticsTab history={gameState.history} />
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 px-8 text-center mt-12">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-4 mb-2">
            <span className="text-[10px] text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer font-bold uppercase tracking-widest">Privacy Policy</span>
            <span className="text-[10px] text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer font-bold uppercase tracking-widest">Terms of Service</span>
            <span className="text-[10px] text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer font-bold uppercase tracking-widest">Support</span>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] opacity-50">
            Career Simulator © 2025 • Master your path.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
