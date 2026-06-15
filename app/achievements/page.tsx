'use client';

import { useEffect } from 'react';
import { useUserStore } from '@/lib/store/userStore';
import { achievements, checkAchievement } from '@/data/achievements';

export default function AchievementsPage() {
  const { 
    profile, 
    missionsProgress, 
    skills: unlockedSkills, 
    achievements: unlockedAchievements,
    unlockAchievement,
    updateProfile 
  } = useUserStore();

  // 检查新成就
  useEffect(() => {
    if (!profile) return;

    const completedCount = Object.values(missionsProgress).filter(
      p => p.status === 'completed'
    ).length;

    const stats = {
      completedMissions: completedCount,
      level: profile.level,
      unlockedSkills: unlockedSkills.length,
    };

    achievements.forEach(achievement => {
      if (!unlockedAchievements.includes(achievement.id)) {
        if (checkAchievement(achievement, stats)) {
          unlockAchievement(achievement.id);
          // 发放奖励
          updateProfile({
            exp: profile.exp + achievement.reward_exp,
            hacker_coins: profile.hacker_coins + achievement.reward_coins,
          });
        }
      }
    });
  }, [profile, missionsProgress, unlockedSkills, unlockedAchievements, unlockAchievement, updateProfile]);

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">成就系统</h1>

        {/* 进度 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">已获得成就</h2>
              <p className="text-muted">
                {unlockedAchievements.length} / {achievements.length}
              </p>
            </div>
            <div className="text-4xl font-bold text-accent">
              {Math.round((unlockedAchievements.length / achievements.length) * 100)}%
            </div>
          </div>
        </div>

        {/* 成就列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map(achievement => {
            const isUnlocked = unlockedAchievements.includes(achievement.id);

            return (
              <div
                key={achievement.id}
                className={`p-6 rounded-lg border transition-all ${
                  isUnlocked
                    ? 'bg-accent/20 border-accent/50'
                    : 'bg-card-bg border-card-border opacity-60'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`text-4xl ${isUnlocked ? '' : 'grayscale'}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{achievement.name}</h3>
                    <p className="text-sm text-muted mb-3">{achievement.description}</p>
                    
                    {isUnlocked ? (
                      <span className="text-accent text-sm">✓ 已达成</span>
                    ) : (
                      <div className="text-xs text-muted">
                        <span>奖励：</span>
                        <span className="text-accent">+{achievement.reward_exp} 经验</span>
                        <span className="mx-1">/</span>
                        <span className="text-yellow-400">+{achievement.reward_coins} 金币</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}