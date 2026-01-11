
import React from 'react';
import { TimelineEvent } from '../types';

interface CareerTimelineProps {
  timeline: TimelineEvent[];
}

const CareerTimeline: React.FC<CareerTimelineProps> = ({ timeline }) => {
  const sortedTimeline = [...timeline].sort((a, b) => b.day - a.day);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Professional Journey</h3>
      <div className="relative space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
        {sortedTimeline.length === 0 ? (
          <p className="text-slate-400 text-sm italic ml-8">Your journey is just beginning...</p>
        ) : (
          sortedTimeline.map((event, idx) => (
            <div key={idx} className="relative pl-10">
              <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                event.type === 'job_change' ? 'bg-emerald-500' :
                event.type === 'promotion' ? 'bg-amber-500' : 'bg-blue-500'
              }`}>
                {event.type === 'job_change' ? (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/></svg>
                ) : (
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                )}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Day {event.day}</span>
                <h4 className="font-bold text-slate-800 text-sm">{event.title}</h4>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CareerTimeline;
