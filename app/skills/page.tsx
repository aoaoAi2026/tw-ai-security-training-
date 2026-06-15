'use client';

import { useUserStore } from '@/lib/store/userStore';
import { skills, canUnlockSkill, calculateTotalBonus } from '@/data/skills';
import Link from 'next/link';

const categoryNames: Record<string, { name: string; icon: string; color: string }> = {
  eng: { name: '工程能力', icon: '🔧', color: 'text-blue-400' },
  anal: { name: '分析能力', icon: '📊', color: 'text-purple-400' },
  ai: { name: 'AI技术', icon: '🤖', color: 'text-green-400' },
  offense: { name: '攻击技术', icon: '⚔️', color: 'text-red-400' },
  defense: { name: '防御技术', icon: '🛡️', color: 'text-cyan-400' },
  综合: { name: '综合', icon: '⭐', color: 'text-yellow-400' },
};

export default function SkillsPage() {
  const { profile, skills: unlockedSkills, addSkill } = useUserStore();

  const totalBonus = calculateTotalBonus(unlockedSkills);

  const handleUnlock = (skillId: string, cost: number) => {
    if ((profile?.skill_points || 0) < cost) return;
    addSkill(skillId);
  };

  const categories = ['eng', 'anal', 'ai', 'offense', 'defense'] as const;

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">技能树</h1>

        {/* 技能点 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">可用技能点</h2>
              <p className="text-muted">解锁技能树中的技能来获得经验加成</p>
            </div>
            <div className="text-4xl font-bold text-purple-400">
              {profile?.skill_points || 0}
            </div>
          </div>
        </div>

        {/* 总加成 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">经验加成</h2>
              <p className="text-muted">已完成技能提供的总经验加成</p>
            </div>
            <div className="text-4xl font-bold text-accent">
              +{(totalBonus * 100).toFixed(0)}%
            </div>
          </div>
        </div>

        {/* 技能分类 */}
        <div className="space-y-8">
          {categories.map(category => {
            const categorySkills = skills.filter(s => s.category === category);
            const info = categoryNames[category];

            return (
              <div key={category} className="bg-card-bg border border-card-border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span>{info.icon}</span>
                  <span className={info.color}>{info.name}</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categorySkills.map(skill => {
                    const isUnlocked = unlockedSkills.includes(skill.id);
                    const canUnlock = profile && canUnlockSkill(skill, profile.level, profile.skill_points);
                    const isLocked = skill.required_level > (profile?.level || 0);

                    return (
                      <div
                        key={skill.id}
                        className={`p-4 rounded-lg border transition-all ${
                          isUnlocked 
                            ? 'bg-accent/20 border-accent/50' 
                            : isLocked
                              ? 'bg-background/50 border-card-border opacity-60'
                              : canUnlock
                                ? 'bg-background border-card-border hover:border-primary-blue cursor-pointer'
                                : 'bg-background border-card-border opacity-60'
                        }`}
                        onClick={() => {
                          if (!isUnlocked && !isLocked && canUnlock) {
                            handleUnlock(skill.id, skill.cost);
                          }
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{skill.name}</h3>
                          {isUnlocked && <span className="text-accent">✓</span>}
                          {isLocked && <span className="text-muted">🔒</span>}
                        </div>

                        <p className="text-sm text-muted mb-2">{skill.description}</p>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted">
                            需要等级 {skill.required_level}
                          </span>
                          {skill.cost > 0 && (
                            <span className={(profile?.skill_points || 0) >= skill.cost ? 'text-purple-400' : 'text-red-400'}>
                              {skill.cost} 技能点
                            </span>
                          )}
                        </div>

                        {skill.effect.exp_bonus_percent > 0 && (
                          <div className="mt-2 text-xs text-accent">
                            经验 +{(skill.effect.exp_bonus_percent * 100).toFixed(0)}%
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* 提示 */}
        <div className="mt-8 text-center text-muted">
          <p>完成高难度任务（难度≥4）可获得技能点</p>
          <p className="text-sm mt-2">
            <Link href="/missions" className="text-primary-blue hover:underline">
              去完成任务 →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}