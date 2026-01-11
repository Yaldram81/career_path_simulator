
import { GameState, ActionType, Skill, CareerStat, TimelineEvent, Job, Notification } from '../types';
import { AVAILABLE_JOBS } from '../constants';

const triggerRandomEvent = (state: GameState): Partial<GameState> | null => {
  const roll = Math.random();
  // 15% chance of a random event
  if (roll > 0.15) return null;

  const events = [
    {
      name: 'Sudden Bonus',
      description: 'Management loved your recent performance! Received a one-time bonus.',
      effect: (s: GameState) => ({
        timeline: [...s.timeline, { day: s.day, type: 'event', title: 'Financial Bonus', description: 'Received $5,000 spot bonus' } as TimelineEvent],
        notifications: [{ id: `event-${Date.now()}`, type: 'success', message: 'You received a $5,000 bonus!', timestamp: new Date() } as Notification, ...s.notifications]
      })
    },
    {
      name: 'Crunch Time',
      description: 'A major project deadline was moved up. Everyone must work harder.',
      effect: (s: GameState) => ({
        stats: { ...s.stats, burnout: Math.min(100, s.stats.burnout + 10), energy: Math.max(0, s.stats.energy - 10) },
        notifications: [{ id: `event-${Date.now()}`, type: 'warning', message: 'Unexpected crunch time increased your burnout!', timestamp: new Date() } as Notification, ...s.notifications]
      })
    },
    {
      name: 'Networking Opportunity',
      description: 'You attended a tech mixer and met some influential people.',
      effect: (s: GameState) => ({
        stats: { ...s.stats, reputation: s.stats.reputation + 10 },
        notifications: [{ id: `event-${Date.now()}`, type: 'info', message: 'Networking success! Reputation increased.', timestamp: new Date() } as Notification, ...s.notifications]
      })
    },
    {
      name: 'Market Downturn',
      description: 'The industry is facing a slump. Morale is low.',
      effect: (s: GameState) => ({
        stats: { ...s.stats, satisfaction: Math.max(0, s.stats.satisfaction - 15) },
        notifications: [{ id: `event-${Date.now()}`, type: 'error', message: 'Market downturn dampened office spirits.', timestamp: new Date() } as Notification, ...s.notifications]
      })
    }
  ];

  const randomEvent = events[Math.floor(Math.random() * events.length)];
  return randomEvent.effect(state);
};

export const processTurn = (state: GameState, action: ActionType, payload?: any): GameState => {
  const newDay = state.day + 1;
  let newSkills = [...state.skills];
  let newStats: CareerStat = { ...state.stats, day: newDay };
  let newTimeline = [...state.timeline];
  let newJob = { ...state.currentJob };
  let newAchievements = [...state.achievements];
  let notificationMessage = "";

  // Skill Decay Logic: Unused skills lose 0.5% every day they aren't used
  newSkills = newSkills.map(s => {
    if (newDay - s.lastUsedAt > 3) {
      return { ...s, level: Math.max(s.level - 0.5, 0) };
    }
    return s;
  });

  switch (action) {
    case 'WORK_LOW':
      newStats.energy = Math.min(100, newStats.energy - 10);
      newStats.burnout = Math.max(0, newStats.burnout - 5);
      newStats.reputation += 1;
      newStats.satisfaction = Math.min(100, newStats.satisfaction + 2);
      notificationMessage = "A relaxed day at the office. Your burnout decreased.";
      break;

    case 'WORK_NORMAL':
      newStats.energy = Math.max(0, newStats.energy - 25);
      newStats.burnout = Math.min(100, newStats.burnout + 5);
      newStats.reputation += 3;
      newStats.satisfaction = Math.max(0, newStats.satisfaction - 2);
      notificationMessage = "Solid day's work. Reputation up!";
      break;

    case 'WORK_HIGH':
      newStats.energy = Math.max(0, newStats.energy - 50);
      newStats.burnout = Math.min(100, newStats.burnout + 15);
      newStats.reputation += 8;
      newStats.satisfaction = Math.max(0, newStats.satisfaction - 8);
      notificationMessage = "Crushing tasks like a machine! High impact, high stress.";
      break;

    case 'LEARN':
      const skillToLearnId = payload as string;
      newSkills = newSkills.map(s => 
        s.id === skillToLearnId ? { ...s, level: Math.min(100, s.level + 5), lastUsedAt: newDay } : s
      );
      newStats.energy = Math.max(0, newStats.energy - 30);
      newStats.burnout = Math.min(100, newStats.burnout + 5);
      notificationMessage = `You studied ${newSkills.find(s => s.id === skillToLearnId)?.name}. Feeling smarter!`;
      break;

    case 'REST':
      newStats.energy = Math.min(100, newStats.energy + 40);
      newStats.burnout = Math.max(0, newStats.burnout - 20);
      newStats.satisfaction = Math.min(100, newStats.satisfaction + 10);
      notificationMessage = "Well-deserved rest. Ready to take on the world.";
      break;

    case 'APPLY':
      const targetJob = AVAILABLE_JOBS.find(j => j.id === payload);
      if (targetJob) {
        const meetsRequirements = targetJob.requirements.every(req => {
          const userSkill = newSkills.find(s => s.id === req.skillId);
          return userSkill && userSkill.level >= req.minLevel;
        });

        if (meetsRequirements) {
          newJob = targetJob;
          newStats.salary = targetJob.salary;
          newTimeline.push({
            day: newDay,
            type: 'job_change',
            title: `Joined ${targetJob.company}`,
            description: `Started as ${targetJob.title}`
          });
          notificationMessage = `Congratulations! You got the job at ${targetJob.company}.`;
        } else {
          newStats.reputation = Math.max(0, newStats.reputation - 5);
          notificationMessage = `Rejected by ${targetJob.company}. You need higher skills.`;
        }
      }
      break;
  }

  // Milestone check
  if (newStats.reputation >= 100 && !newAchievements.includes('Known Expert')) {
    newAchievements.push('Known Expert');
    newTimeline.push({ day: newDay, type: 'milestone', title: 'Achievement: Known Expert', description: 'Your industry reputation reached 100!' });
  }

  // Handle burnout penalties
  if (newStats.burnout > 80) {
    newStats.satisfaction = Math.max(0, newStats.satisfaction - 10);
    newStats.energy = Math.max(0, newStats.energy - 10);
    if (newStats.burnout === 100) {
       notificationMessage = "CRITICAL BURNOUT! You collapsed and were forced to take unpaid leave.";
       newStats.energy = 20;
       newStats.burnout = 60;
    }
  }

  // Passive changes per day
  newStats.energy = Math.min(100, newStats.energy + 5);

  let nextState: GameState = {
    ...state,
    day: newDay,
    currentJob: newJob,
    skills: newSkills,
    stats: newStats,
    history: [...state.history, newStats],
    timeline: newTimeline,
    achievements: newAchievements,
    notifications: [
      { id: Date.now().toString(), type: 'info', message: notificationMessage, timestamp: new Date() },
      ...state.notifications.slice(0, 4)
    ]
  };

  // Trigger random event for the new state
  const eventUpdate = triggerRandomEvent(nextState);
  if (eventUpdate) {
    nextState = { ...nextState, ...eventUpdate };
  }

  return nextState;
};
