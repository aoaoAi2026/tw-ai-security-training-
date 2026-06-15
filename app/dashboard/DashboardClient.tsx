'use client';

import { useUserStore, getTotalProgress, getWeekProgress } from '@/lib/store/userStore';
import Link from 'next/link';
import { expThreshold } from '@/lib/mission/checker';
import { useEffect } from 'react';

export default function DashboardClient() {
  const { profile, missionsProgress, achievements, skills, checkNewDay } = useUserStore();

  useEffect(() => {
    checkNewDay();
  }, [checkNewDay]);

  if (!profile) {
    return (
      <div className="min-h-[calc(100vh-64px)] p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">特工仪表盘</h1>

          {/* 提示登录 */}
          <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">欢迎来到星盾训练营</h2>
            <p className="text-muted mb-6">
              登录后即可开始你的AI安全特工之旅。完成任务获取经验、升级、解锁技能树！
            </p>
            <div className="flex gap-4">
              <Link
                href="/auth/login"
                className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors font-semibold"
              >
                登录
              </Link>
              <Link
                href="/missions"
                className="px-6 py-3 rounded-lg bg-card-bg border border-card-border hover:border-primary-blue transition-colors font-semibold"
              >
                浏览任务（无需登录）
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalProgress = getTotalProgress(missionsProgress);
  const currentWeek = Math.ceil((Object.values(missionsProgress).filter(p => p.status === 'completed').length + 1) / 7);
  const weekProgress = getWeekProgress(missionsProgress, currentWeek);
  const nextExp = expThreshold(profile.level);

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">特工仪表盘</h1>

        {/* 欢迎 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">
            欢迎回来，{profile.nickname || '特工'}！
          </h2>
          <p className="text-muted">
            {totalProgress.completed === 0 
              ? '开始你的第一个任务吧！' 
              : `你已经完成了 ${totalProgress.completed} 个任务，继续加油！`}
          </p>
        </div>

        {/* 状态卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-muted text-sm mb-2">等级</div>
            <div className="text-3xl font-bold text-primary-blue">
              Lv.{profile.level}
            </div>
          </div>
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-muted text-sm mb-2">经验</div>
            <div className="text-2xl font-bold">
              {profile.exp} / {nextExp}
            </div>
            <div className="mt-2 h-2 bg-background rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent exp-bar"
                style={{ width: `${Math.round((profile.exp / nextExp) * 100)}%` }}
              />
            </div>
          </div>
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-muted text-sm mb-2">黑客币</div>
            <div className="text-3xl font-bold text-yellow-400">
              {profile.hacker_coins}
            </div>
          </div>
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-muted text-sm mb-2">技能点</div>
            <div className="text-3xl font-bold text-purple-400">
              {profile.skill_points}
            </div>
          </div>
        </div>

        {/* 总进度 */}
        <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">总体进度</h3>
              <p className="text-sm text-muted">
                {totalProgress.completed} / {totalProgress.total} 任务 ({totalProgress.percentage}%)
              </p>
            </div>
            <div className="text-4xl font-bold text-accent">
              {totalProgress.percentage}%
            </div>
          </div>
          <div className="h-4 bg-background rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-blue to-accent transition-all"
              style={{ width: `${totalProgress.percentage}%` }}
            />
          </div>
        </div>

        {/* 当前周进度 */}
        {currentWeek <= 24 && (
          <div className="bg-card-bg border border-card-border rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">第 {currentWeek} 周</h3>
                <p className="text-sm text-muted">
                  {weekProgress.completed} / {weekProgress.total} 任务
                </p>
              </div>
              <Link
                href={`/map#week-${currentWeek}`}
                className="px-4 py-2 text-sm rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors"
              >
                查看详情
              </Link>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-blue transition-all"
                style={{ width: `${weekProgress.percentage}%` }}
              />
            </div>
          </div>
        )}

        {/* 阵营选择 */}
        {profile.faction === null && (
          <div className="bg-card-bg border-2 border-primary-blue rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">选择你的阵营</h2>
            <p className="text-muted mb-4">
              首次进入训练营，请选择你的阵营身份。这将影响你的界面主题和部分任务剧情。
            </p>
            <div className="flex gap-4">
              <button className="flex-1 px-6 py-4 rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors font-semibold text-lg">
                🛡️ 蓝队 · 防御方
              </button>
              <button className="flex-1 px-6 py-4 rounded-lg bg-primary-red hover:bg-primary-red/80 transition-colors font-semibold text-lg">
                ⚔️ 红队 · 攻击方
              </button>
            </div>
          </div>
        )}

        {/* 快捷入口 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <a href="/missions" className="bg-card-bg border border-card-border rounded-lg p-6 hover:border-primary-blue transition-colors block">
            <div className="text-2xl mb-3">📋</div>
            <h3 className="font-semibold mb-2">任务列表</h3>
            <p className="text-sm text-muted">浏览全部168个任务</p>
          </a>
          <a href="/map" className="bg-card-bg border border-card-border rounded-lg p-6 hover:border-primary-blue transition-colors block">
            <div className="text-2xl mb-3">🗺️</div>
            <h3 className="font-semibold mb-2">进度地图</h3>
            <p className="text-sm text-muted">可视化任务进度</p>
          </a>
          <a href="/skills" className="bg-card-bg border border-card-border rounded-lg p-6 hover:border-primary-blue transition-colors block">
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="font-semibold mb-2">技能树</h3>
            <p className="text-sm text-muted">已解锁 {skills.length} 个技能</p>
          </a>
          <a href="/achievements" className="bg-card-bg border border-card-border rounded-lg p-6 hover:border-primary-blue transition-colors block">
            <div className="text-2xl mb-3">🏆</div>
            <h3 className="font-semibold mb-2">成就</h3>
            <p className="text-sm text-muted">已获得 {achievements.length} 个</p>
          </a>
        </div>
      </div>
    </div>
  );
}