
export interface Skill {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: 'Technical' | 'Soft' | 'Management';
  lastUsedAt: number; // The day it was last practiced
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary: number;
  level: number;
  description: string;
  requirements: { skillId: string; minLevel: number }[];
}

export interface CareerStat {
  day: number;
  burnout: number;
  satisfaction: number;
  energy: number;
  reputation: number;
  salary: number;
}

export interface TimelineEvent {
  day: number;
  type: 'promotion' | 'job_change' | 'milestone' | 'event';
  title: string;
  description: string;
}

export interface GameState {
  day: number;
  name: string;
  currentJob: Job;
  skills: Skill[];
  stats: CareerStat;
  history: CareerStat[];
  timeline: TimelineEvent[];
  notifications: Notification[];
  achievements: string[];
}

export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  timestamp: Date;
}

export type ActionType = 'WORK_LOW' | 'WORK_NORMAL' | 'WORK_HIGH' | 'LEARN' | 'REST' | 'APPLY';
