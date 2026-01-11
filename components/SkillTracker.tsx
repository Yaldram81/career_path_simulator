
import React from 'react';
import { Skill } from '../types';

interface SkillTrackerProps {
  skills: Skill[];
  currentDay: number;
}

const SkillTracker: React.FC<SkillTrackerProps> = ({ skills, currentDay }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">Expertise Profile</h3>
        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md font-bold uppercase">Decay Active</span>
      </div>
      <div className="space-y-6">
        {skills.map(skill => {
          const daysSinceUsed = currentDay - skill.lastUsedAt;
          const isDecaying = daysSinceUsed > 3;

          return (
            <div key={skill.id} className="group relative">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-sm font-semibold text-slate-700 block">{skill.name}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-tighter">{skill.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  {isDecaying && (
                    <span className="text-[10px] text-amber-600 font-bold animate-pulse">⚠️ Decaying</span>
                  )}
                  <span className="text-sm font-bold text-blue-600">{skill.level.toFixed(1)}%</span>
                </div>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ease-out ${
                    skill.level > 80 ? 'bg-emerald-500' : 
                    skill.level > 40 ? 'bg-blue-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              
              {/* Custom Hover Tooltip */}
              <div className="absolute z-10 top-full left-0 mt-2 p-3 bg-slate-800 text-white rounded-lg text-xs w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
                <p className="font-bold mb-1 border-b border-slate-700 pb-1">{skill.name} Details</p>
                <div className="space-y-1 mt-1">
                  <p><span className="text-slate-400">Growth:</span> Stable</p>
                  <p><span className="text-slate-400">Decay Rate:</span> 0.5% / day</p>
                  <p><span className="text-slate-400">Last Used:</span> Day {skill.lastUsedAt}</p>
                  <p className="italic text-[10px] text-slate-500 mt-2">Practice every 3 days to prevent decay.</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillTracker;
