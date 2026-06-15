'use client';

import { useState } from 'react';
import type { Mission } from '@/lib/types';
import MissionList from '@/components/mission/MissionList';
import { useUserStore } from '@/lib/store/userStore';
import missionsData from '@/data/missions.json';

export default function MissionListPage() {
  const { missionsProgress } = useUserStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'skipped'>('all');

  // 导入任务数据
  const missions = missionsData as Mission[];

  // 按周分组
  function groupMissionsByWeek(missions: Mission[]): Record<number, Mission[]> {
    const grouped: Record<number, Mission[]> = {};
    for (const mission of missions) {
      if (!grouped[mission.week]) {
        grouped[mission.week] = [];
      }
      grouped[mission.week].push(mission);
    }
    return grouped;
  }

  // 应用筛选
  const filteredMissions = missions.filter((m: Mission) => {
    const status = missionsProgress[m.id]?.status || 'pending';
    if (filter === 'all') return true;
    return status === filter;
  });

  const groupedMissions = groupMissionsByWeek(filteredMissions);

  // 统计
  const total = missions.length;
  const completed = Object.values(missionsProgress).filter(p => p.status === 'completed').length;
  const pending = total - completed;

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        {/* 标题和统计 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">任务列表</h1>
            <p className="text-muted mt-1">
              共 {total} 个任务 · 已完成 {completed} · 待完成 {pending}
            </p>
          </div>
        </div>

        {/* 筛选器 */}
        <div className="flex gap-2 mb-8">
          {(['all', 'pending', 'completed', 'skipped'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary-blue text-white'
                  : 'bg-card-bg border border-card-border hover:border-primary-blue'
              }`}
            >
              {f === 'all' ? '全部' : 
               f === 'pending' ? '待完成' : 
               f === 'completed' ? '已完成' : '已跳过'}
            </button>
          ))}
        </div>

        {/* 任务列表 */}
        <MissionList groupedMissions={groupedMissions} />
      </div>
    </div>
  );
}