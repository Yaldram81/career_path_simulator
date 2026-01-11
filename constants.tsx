
import { Job, Skill } from './types';

export const INITIAL_SKILLS: Skill[] = [
  { id: 'coding', name: 'Coding', level: 20, category: 'Technical', lastUsedAt: 1 },
  { id: 'communication', name: 'Communication', level: 30, category: 'Soft', lastUsedAt: 1 },
  { id: 'problem_solving', name: 'Problem Solving', level: 25, category: 'Technical', lastUsedAt: 1 },
  { id: 'leadership', name: 'Leadership', level: 10, category: 'Management', lastUsedAt: 1 },
];

export const INITIAL_JOB: Job = {
  id: 'jr_dev',
  title: 'Junior Web Developer',
  company: 'QuickLaunch Startups',
  salary: 45000,
  level: 1,
  description: 'Writing simple components and fixing minor CSS bugs.',
  requirements: [],
};

export const AVAILABLE_JOBS: Job[] = [
  {
    id: 'mid_dev',
    title: 'Mid-Level Fullstack Engineer',
    company: 'GrowthScale Inc',
    salary: 85000,
    level: 2,
    description: 'Leading feature development and architecting APIs.',
    requirements: [
      { skillId: 'coding', minLevel: 50 },
      { skillId: 'problem_solving', minLevel: 45 },
    ],
  },
  {
    id: 'sr_dev',
    title: 'Senior Software Architect',
    company: 'LegacyCorp',
    salary: 135000,
    level: 3,
    description: 'Reviewing systems, mentoring juniors, and setting tech standards.',
    requirements: [
      { skillId: 'coding', minLevel: 80 },
      { skillId: 'communication', minLevel: 60 },
      { skillId: 'problem_solving', minLevel: 75 },
    ],
  },
  {
    id: 'tech_lead',
    title: 'Technical Lead',
    company: 'Visionary AI',
    salary: 165000,
    level: 4,
    description: 'Bridging the gap between engineering and business strategy.',
    requirements: [
      { skillId: 'coding', minLevel: 85 },
      { skillId: 'communication', minLevel: 85 },
      { skillId: 'leadership', minLevel: 60 },
    ],
  },
  {
    id: 'cto',
    title: 'Chief Technology Officer',
    company: 'Unicorn Dreams',
    salary: 280000,
    level: 5,
    description: 'Scaling global infrastructure and managing hundreds of engineers.',
    requirements: [
      { skillId: 'communication', minLevel: 95 },
      { skillId: 'leadership', minLevel: 90 },
      { skillId: 'problem_solving', minLevel: 90 },
    ],
  },
];
