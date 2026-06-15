'use client';

import { useUserStore, getWeekProgress, getTotalProgress } from '@/lib/store/userStore';
import missionsData from '@/data/missions.json';
import type { Mission } from '@/lib/types';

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

export default function MapPage() {
  const { profile, missionsProgress } = useUserStore();
  const totalProgress = getTotalProgress(missionsProgress);

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">学习地图</h1>

        {/* 总进度 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">总体进度</h2>
              <p className="text-muted">完成 {totalProgress.completed} / {totalProgress.total} 个任务</p>
            </div>
            <div className="text-4xl font-bold text-accent">
              {totalProgress.percentage}%
            </div>
          </div>
          <div className="h-4 bg-background rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-blue to-accent transition-all duration-500"
              style={{ width: `${totalProgress.percentage}%` }}
            />
          </div>
        </div>

        {/* 用户状态 */}
        {profile && (
          <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">当前状态</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-muted text-sm">等级</div>
                <div className="text-2xl font-bold text-primary-blue">
                  Lv.{profile.level}
                </div>
              </div>
              <div>
                <div className="text-muted text-sm">黑客币</div>
                <div className="text-2xl font-bold text-yellow-400">
                  {profile.hacker_coins}
                </div>
              </div>
              <div>
                <div className="text-muted text-sm">技能点</div>
                <div className="text-2xl font-bold text-purple-400">
                  {profile.skill_points}
                </div>
              </div>
              <div>
                <div className="text-muted text-sm">阵营</div>
                <div className="text-2xl font-bold">
                  {profile.faction === 'blue' ? '🛡️ 蓝队' : 
                   profile.faction === 'red' ? '⚔️ 红队' : 
                   '❓ 未选择'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 24周地图 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">24周学习路径</h2>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {Array.from({ length: 24 }, (_, i) => i + 1).map(week => {
              const weekProgress = getWeekProgress(missionsProgress, week);
              const isComplete = weekProgress.completed === weekProgress.total;
              const isStarted = weekProgress.completed > 0;
              
              return (
                <a
                  key={week}
                  href={`/map#week-${week}`}
                  className={`relative p-3 rounded-lg border text-center transition-all hover:scale-105 ${
                    isComplete 
                      ? 'bg-green-500/20 border-green-500/50' 
                      : isStarted 
                        ? 'bg-primary-blue/20 border-primary-blue/50' 
                        : 'bg-background border-card-border hover:border-primary-blue'
                  }`}
                >
                  <div className="text-lg font-bold">{week}</div>
                  <div className="text-xs text-muted">
                    {weekProgress.completed}/{weekProgress.total}
                  </div>
                  {isComplete && (
                    <span className="absolute -top-1 -right-1 text-green-400">✓</span>
                  )}
                </a>
              );
            })}
          </div>
        </div>

        {/* 周详情 */}
        <div className="mt-8 space-y-4">
          {Array.from({ length: 24 }, (_, i) => i + 1).map(week => {
            const weekMissions = (missionsData as Mission[]).filter(m => m.week === week);
            const weekProgress = getWeekProgress(missionsProgress, week);
            
            return (
              <div 
                key={week} 
                id={`week-${week}`}
                className="bg-card-bg border border-card-border rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      第 {week} 周：{weekNames[week]}
                    </h3>
                    <p className="text-sm text-muted">
                      进度：{weekProgress.completed} / {weekProgress.total} 
                      ({weekProgress.percentage}%)
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-2 w-32 bg-background rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent transition-all"
                        style={{ width: `${weekProgress.percentage}%` }}
                      />
                    </div>
                    {weekProgress.completed === weekProgress.total && (
                      <span className="text-green-400">🎉</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {weekMissions.map(mission => {
                    const status = missionsProgress[mission.id]?.status || 'pending';
                    
                    return (
                      <a
                        key={mission.id}
                        href={`/mission/${mission.week}/${mission.day}`}
                        className={`p-2 rounded text-center text-xs transition-all hover:scale-110 ${
                          status === 'completed' 
                            ? 'bg-green-500/30 text-green-400' 
                            : status === 'skipped'
                              ? 'bg-gray-500/30 text-gray-400'
                              : 'bg-background border border-card-border hover:border-primary-blue'
                        }`}
                      >
                        <div className="font-semibold">{mission.id}</div>
                        <div className="text-[10px] text-muted truncate">
                          {mission.title.substring(0, 8)}...
                        </div>
                        {status === 'completed' && <span>✓</span>}
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}