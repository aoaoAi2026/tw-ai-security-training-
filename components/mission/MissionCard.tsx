'use client';

import type { Mission } from '@/lib/types';
import { useUserStore } from '@/lib/store/userStore';
import Link from 'next/link';

interface MissionCardProps {
  mission: Mission;
}

const difficultyColors: Record<number, string> = {
  1: 'bg-green-500/20 text-green-400',
  2: 'bg-blue-500/20 text-blue-400',
  3: 'bg-yellow-500/20 text-yellow-400',
  4: 'bg-orange-500/20 text-orange-400',
  5: 'bg-red-500/20 text-red-400',
};

const categoryLabels: Record<string, string> = {
  eng: '工程',
  anal: '分析',
  ai: 'AI',
  offense: '攻击',
  defense: '防御',
  综合: '综合',
};

export default function MissionCard({ mission }: MissionCardProps) {
  const { getMissionStatus } = useUserStore();
  const status = getMissionStatus(mission.id);

  return (
    <Link
      href={`/mission/${mission.week}/${mission.day}`}
      className={`block bg-background border rounded-lg p-4 hover:border-primary-blue transition-colors relative ${
        status === 'completed' 
          ? 'border-green-500/50 bg-green-500/10' 
          : status === 'skipped'
            ? 'border-gray-500/50 opacity-60'
            : 'border-card-border'
      }`}
    >
      {/* 完成标记 */}
      {status === 'completed' && (
        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs">
          ✓
        </div>
      )}
      {status === 'skipped' && (
        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center text-white text-xs">
          ⊘
        </div>
      )}

      {/* 任务编号 */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted">
          #{mission.id} · 第{mission.week}周第{mission.day}天
        </span>
        <span className={`px-2 py-1 rounded text-xs ${difficultyColors[mission.difficulty]}`}>
          ★{mission.difficulty}
        </span>
      </div>

      {/* 标题 */}
      <h3 className="font-semibold mb-2">{mission.title}</h3>

      {/* 剧情简介 */}
      <p className="text-sm text-muted mb-3 line-clamp-2">{mission.story}</p>

      {/* 奖励 */}
      <div className="flex items-center gap-4 text-xs">
        <span className="text-accent">
          +{mission.exp_reward} EXP
        </span>
        <span className="text-yellow-400">
          +{mission.coin_reward} 币
        </span>
        {mission.skill_point_reward > 0 && (
          <span className="text-purple-400">
            +{mission.skill_point_reward} SP
          </span>
        )}
      </div>

      {/* 类别和时间 */}
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-primary-blue">
          {categoryLabels[mission.category] || mission.category}
        </span>
        <span className="text-muted">
          ~{mission.estimated_minutes}分钟
        </span>
      </div>
    </Link>
  );
}