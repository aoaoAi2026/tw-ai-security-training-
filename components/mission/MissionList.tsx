'use client';

import type { Mission } from '@/lib/types';
import MissionCard from './MissionCard';
import { useState } from 'react';

interface MissionListProps {
  groupedMissions: Record<number, Mission[]>;
}

export default function MissionList({ groupedMissions }: MissionListProps) {
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([1]);

  const toggleWeek = (week: number) => {
    setExpandedWeeks(prev => 
      prev.includes(week) 
        ? prev.filter(w => w !== week)
        : [...prev, week]
    );
  };

  const weekNames: Record<number, string> = {
    1: 'Python安全编程 & 网络协议',
    2: '安全数据结构 & 数据处理',
    3: '数学基础 & 统计异常检测',
    4: '安全特征工程',
    5: '数据可视化 & 探索性分析',
    6: '监督学习-分类',
    7: '集成学习 & 模型评估',
    8: '无监督学习 & 异常检测',
    9: '神经网络基础',
    10: '卷积 & 循环网络',
    11: '自编码器 & 生成模型',
    12: '图神经网络 & Transformer',
    13: '对抗攻击理论与实践',
    14: '黑盒攻击 & 物理攻击',
    15: '对抗防御策略',
    16: 'LLM基础 & Prompt注入',
    17: 'LLM应用安全',
    18: 'LLM赋能安全 & AI生成内容',
    19: 'MLOps & 模型部署',
    20: 'ML安全 & 隐私保护',
    21: 'AI安全系统设计 & 攻防靶场',
    22: '综合攻防实战',
    23: '最终项目（Part 1）',
    24: '最终项目（Part 2）& 毕业',
  };

  return (
    <div className="space-y-4">
      {Object.entries(groupedMissions).map(([week, missions]) => (
        <div key={week} className="bg-card-bg border border-card-border rounded-lg">
          {/* 周标题 - 可折叠 */}
          <button
            onClick={() => toggleWeek(Number(week))}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-background/50 transition-colors"
          >
            <div>
              <h2 className="text-lg font-semibold">
                第 {week} 周：{weekNames[Number(week)] || '综合实战'}
              </h2>
              <p className="text-sm text-muted">
                {missions.length} 个任务
              </p>
            </div>
            <span className="text-2xl">
              {expandedWeeks.includes(Number(week)) ? '−' : '+'}
            </span>
          </button>

          {/* 任务列表 */}
          {expandedWeeks.includes(Number(week)) && (
            <div className="px-6 pb-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {missions.map(mission => (
                <MissionCard key={mission.id} mission={mission} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}