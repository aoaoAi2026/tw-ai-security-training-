import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  UserProfile,
  MissionProgress,
  ItemInventory,
  ActiveEffects,
  MissionStatus,
  Mission,
} from '@/lib/types';
import { calculateRewards } from '@/lib/mission/checker';

interface UserState {
  // 用户资料
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;

  // 任务进度
  missionsProgress: Record<number, MissionProgress>;
  setMissionProgress: (missionId: number, progress: MissionProgress) => void;
  completeMission: (
    missionId: number,
    mission: { exp_reward: number; coin_reward: number; skill_point_reward: number }
  ) => { leveledUp: boolean; expGained: number };
  skipMission: (missionId: number) => void;
  getMissionStatus: (missionId: number) => MissionStatus;

  // 技能
  skills: string[];
  addSkill: (skillId: string) => void;

  // 道具
  itemInventory: ItemInventory;
  addItem: (itemId: string, count?: number) => void;
  useItem: (itemId: string) => boolean;

  // 激活效果（不持久化）
  activeEffects: ActiveEffects;
  setExpDoubleNext: (value: boolean) => void;

  // 随机事件
  lastEventDate: string | null;
  completedEventIdsToday: number[];
  checkNewDay: () => void;
  addCompletedEvent: (eventId: number) => void;

  // 成就
  achievements: string[];
  unlockAchievement: (achievementId: string) => void;

  // 加载状态
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // 用户资料
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),

      // 任务进度
      missionsProgress: {},
      setMissionProgress: (missionId, progress) =>
        set((state) => ({
          missionsProgress: {
            ...state.missionsProgress,
            [missionId]: progress,
          },
        })),

      completeMission: (missionId, mission) => {
        const state = get();
        const profile = state.profile;
        if (!profile) return { leveledUp: false, expGained: 0 };

        // 检查是否已完成或已跳过
        const currentStatus = state.missionsProgress[missionId]?.status;
        if (currentStatus === 'completed' || currentStatus === 'skipped') {
          return { leveledUp: false, expGained: 0 };
        }

        // 计算奖励
        const rewards = calculateRewards(
          { ...mission, difficulty: 1 } as Mission,
          profile.level,
          profile.exp,
          0, // 技能加成暂不计算
          state.activeEffects.exp_double_next
        );

        // 更新任务状态
        set((s) => ({
          missionsProgress: {
            ...s.missionsProgress,
            [missionId]: {
              mission_id: missionId,
              status: 'completed',
              completed_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          },
        }));

        // 更新用户资料
        set((s) => ({
          profile: s.profile
            ? {
                ...s.profile,
                level: rewards.newLevel,
                exp: rewards.newExp,
                hacker_coins: s.profile.hacker_coins + rewards.coinsGained,
                skill_points:
                  s.profile.skill_points + rewards.skillPointsGained,
                updated_at: new Date().toISOString(),
              }
            : null,
        }));

        // 清除双倍经验状态
        if (state.activeEffects.exp_double_next) {
          set((s) => ({
            activeEffects: { ...s.activeEffects, exp_double_next: false },
          }));
        }

        return { leveledUp: rewards.leveledUp, expGained: rewards.expGained };
      },

      skipMission: (missionId) => {
        const state = get();
        const currentStatus = state.missionsProgress[missionId]?.status;
        if (currentStatus === 'completed' || currentStatus === 'skipped') {
          return;
        }

        set((s) => ({
          missionsProgress: {
            ...s.missionsProgress,
            [missionId]: {
              mission_id: missionId,
              status: 'skipped',
              updated_at: new Date().toISOString(),
            },
          },
        }));
      },

      getMissionStatus: (missionId) => {
        return get().missionsProgress[missionId]?.status || 'pending';
      },

      // 技能
      skills: [],
      addSkill: (skillId) =>
        set((state) => ({
          skills: state.skills.includes(skillId)
            ? state.skills
            : [...state.skills, skillId],
        })),

      // 道具
      itemInventory: {},
      addItem: (itemId, count = 1) =>
        set((state) => ({
          itemInventory: {
            ...state.itemInventory,
            [itemId]: (state.itemInventory[itemId] || 0) + count,
          },
        })),

      useItem: (itemId) => {
        const state = get();
        const count = state.itemInventory[itemId] || 0;
        if (count <= 0) return false;

        set((s) => ({
          itemInventory: {
            ...s.itemInventory,
            [itemId]: s.itemInventory[itemId] - 1,
          },
        }));

        // 激活效果
        if (itemId === 'exp_double') {
          set((s) => ({
            activeEffects: { ...s.activeEffects, exp_double_next: true },
          }));
        }

        return true;
      },

      // 激活效果
      activeEffects: { exp_double_next: false },
      setExpDoubleNext: (value) =>
        set((state) => ({
          activeEffects: { ...state.activeEffects, exp_double_next: value },
        })),

      // 随机事件
      lastEventDate: null,
      completedEventIdsToday: [],
      checkNewDay: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();
        if (state.lastEventDate !== today) {
          set({ lastEventDate: today, completedEventIdsToday: [] });
        }
      },
      addCompletedEvent: (eventId) =>
        set((state) => ({
          completedEventIdsToday: [...state.completedEventIdsToday, eventId],
        })),

      // 成就
      achievements: [],
      unlockAchievement: (achievementId) =>
        set((state) => ({
          achievements: state.achievements.includes(achievementId)
            ? state.achievements
            : [...state.achievements, achievementId],
        })),

      // 加载状态
      isLoading: false,
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'ai-security-user-store',
      // 只持久化这些字段
      partialize: (state) => ({
        profile: state.profile,
        missionsProgress: state.missionsProgress,
        skills: state.skills,
        itemInventory: state.itemInventory,
        achievements: state.achievements,
      }),
    }
  )
);

// 辅助函数：计算本周完成度
export function getWeekProgress(
  missionsProgress: Record<number, MissionProgress>,
  week: number
): { completed: number; total: number; percentage: number } {
  const weekMissions = Object.entries(missionsProgress).filter(
    ([id]) => {
      const missionId = parseInt(id);
      return missionId >= (week - 1) * 7 + 1 && missionId <= week * 7;
    }
  );
  const completed = weekMissions.filter(
    ([, p]) => p.status === 'completed'
  ).length;
  const total = 7;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

// 辅助函数：计算总完成度
export function getTotalProgress(
  missionsProgress: Record<number, MissionProgress>
): { completed: number; total: number; percentage: number } {
  const completed = Object.values(missionsProgress).filter(
    (p) => p.status === 'completed'
  ).length;
  const total = 168;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}
