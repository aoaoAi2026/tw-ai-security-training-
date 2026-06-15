import type { Achievement } from '@/lib/types';

// 成就定义
export const achievements: Achievement[] = [
  {
    id: 'first_blood',
    name: '初出茅庐',
    description: '完成第一个任务',
    icon: '🎯',
    condition: { type: 'mission_count', value: 1 },
    reward_exp: 50,
    reward_coins: 20,
    one_time: true,
  },
  {
    id: 'week_1_complete',
    name: '第一周',
    description: '完成第一周所有任务',
    icon: '📅',
    condition: { type: 'week_complete', value: 1 },
    reward_exp: 200,
    reward_coins: 100,
    one_time: true,
  },
  {
    id: 'mission_10',
    name: '小有所成',
    description: '完成10个任务',
    icon: '⭐',
    condition: { type: 'mission_count', value: 10 },
    reward_exp: 150,
    reward_coins: 80,
    one_time: true,
  },
  {
    id: 'level_5',
    name: '等级5',
    description: '达到5级',
    icon: '🏆',
    condition: { type: 'level_reach', value: 5 },
    reward_exp: 100,
    reward_coins: 50,
    one_time: true,
  },
  {
    id: 'mission_50',
    name: '半程过半',
    description: '完成50个任务',
    icon: '🌟',
    condition: { type: 'mission_count', value: 50 },
    reward_exp: 300,
    reward_coins: 200,
    one_time: true,
  },
  {
    id: 'week_12_complete',
    name: '中点冲刺',
    description: '完成前12周所有任务',
    icon: '🚀',
    condition: { type: 'week_complete', value: 12 },
    reward_exp: 500,
    reward_coins: 300,
    one_time: true,
  },
  {
    id: 'level_10',
    name: '资深特工',
    description: '达到10级',
    icon: '🎖️',
    condition: { type: 'level_reach', value: 10 },
    reward_exp: 200,
    reward_coins: 150,
    one_time: true,
  },
  {
    id: 'skill_master',
    name: '技能大师',
    description: '解锁5个技能',
    icon: '💎',
    condition: { type: 'skill_count', value: 5 },
    reward_exp: 250,
    reward_coins: 100,
    one_time: true,
  },
  {
    id: 'mission_100',
    name: '接近终点',
    description: '完成100个任务',
    icon: '💫',
    condition: { type: 'mission_count', value: 100 },
    reward_exp: 500,
    reward_coins: 400,
    one_time: true,
  },
  {
    id: 'graduate',
    name: '毕业',
    description: '完成所有168个任务',
    icon: '🎓',
    condition: { type: 'mission_count', value: 168 },
    reward_exp: 1000,
    reward_coins: 1000,
    one_time: true,
  },
];

export function getAchievementById(id: string): Achievement | undefined {
  return achievements.find(a => a.id === id);
}

// 检查成就条件
export function checkAchievement(
  achievement: Achievement,
  stats: {
    completedMissions: number;
    level: number;
    unlockedSkills: number;
  }
): boolean {
  switch (achievement.condition.type) {
    case 'mission_count':
      return stats.completedMissions >= achievement.condition.value;
    case 'level_reach':
      return stats.level >= achievement.condition.value;
    case 'skill_count':
      return stats.unlockedSkills >= achievement.condition.value;
    case 'week_complete':
      // 需要检查特定周是否完成
      return Math.floor(stats.completedMissions / 7) >= achievement.condition.value;
    default:
      return false;
  }
}
