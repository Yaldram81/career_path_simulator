
import React, { useState } from 'react';
import { ActionType, Skill, Job } from '../types';
import { AVAILABLE_JOBS } from '../constants';

interface DecisionPanelProps {
  skills: Skill[];
  onAction: (type: ActionType, payload?: any) => void;
  energy: number;
}

const DecisionPanel: React.FC<DecisionPanelProps> = ({ skills, onAction, energy }) => {
  const [selectedSkill, setSelectedSkill] = useState(skills[0].id);
  const [selectedJob, setSelectedJob] = useState(AVAILABLE_JOBS[0].id);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Current Actions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button 
            onClick={() => onAction('WORK_NORMAL')}
            disabled={energy < 25}
            className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">💼</span>
            <span className="font-bold text-slate-700">Work Normal</span>
            <span className="text-xs text-slate-400">25 Energy | +3 Rep</span>
          </button>

          <button 
            onClick={() => onAction('WORK_HIGH')}
            disabled={energy < 50}
            className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-slate-100 hover:border-red-200 hover:bg-red-50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">🔥</span>
            <span className="font-bold text-slate-700">Work Hard</span>
            <span className="text-xs text-slate-400">50 Energy | +8 Rep</span>
          </button>

          <button 
            onClick={() => onAction('REST')}
            className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-slate-100 hover:border-green-200 hover:bg-green-50 transition-all group"
          >
            <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">🧘</span>
            <span className="font-bold text-slate-700">Rest / Recover</span>
            <span className="text-xs text-slate-400">+40 Energy | -20 Burnout</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Professional Development
          </h3>
          <div className="flex gap-2">
            <select 
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {skills.map(s => (
                <option key={s.id} value={s.id}>{s.name} (Lvl {s.level})</option>
              ))}
            </select>
            <button 
              onClick={() => onAction('LEARN', selectedSkill)}
              disabled={energy < 30}
              className="px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              Study
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-400">Costs 30 Energy. Increases skill level by 5.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Career Opportunities
          </h3>
          <div className="flex gap-2">
            <select 
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {AVAILABLE_JOBS.map(j => (
                <option key={j.id} value={j.id}>{j.title} @ {j.company} (${j.salary.toLocaleString()})</option>
              ))}
            </select>
            <button 
              onClick={() => onAction('APPLY', selectedJob)}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors"
            >
              Apply
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-400">Checks your skills. Rejection hurts your reputation.</p>
        </div>
      </div>
    </div>
  );
};

export default DecisionPanel;
