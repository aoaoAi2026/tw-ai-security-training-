'use client';

import { useState } from 'react';
import type { Mission } from '@/lib/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { useUserStore } from '@/lib/store/userStore';
import { checkMissionCompletion, expThreshold } from '@/lib/mission/checker';

interface MissionContentProps {
  mission: Mission;
}

const difficultyLabels: Record<number, string> = {
  1: '入门',
  2: '基础',
  3: '中等',
  4: '困难',
  5: '挑战',
};

export default function MissionContent({ mission }: MissionContentProps) {
  const [submission, setSubmission] = useState('');
  const [result, setResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const { profile, completeMission, getMissionStatus } = useUserStore();
  const status = getMissionStatus(mission.id);

  const handleSubmit = () => {
    const checkResult = checkMissionCompletion(mission, submission);
    setResult(checkResult);

    if (checkResult.passed && profile) {
      const { leveledUp } = completeMission(mission.id, {
        exp_reward: mission.exp_reward,
        coin_reward: mission.coin_reward,
        skill_point_reward: mission.skill_point_reward,
      });

      if (leveledUp) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
    }
  };

  const handleSkip = () => {
    const { skipMission } = useUserStore.getState();
    skipMission(mission.id);
    setResult({ passed: false, message: '任务已跳过' });
  };

  const nextExp = profile ? expThreshold(profile.level) : 100;
  const expPercent = profile ? Math.round((profile.exp / nextExp) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* 返回链接 */}
      <Link
        href="/missions"
        className="text-muted hover:text-foreground transition-colors"
      >
        ← 返回任务列表
      </Link>

      {/* 任务头部 */}
      <div className="bg-card-bg border border-card-border rounded-lg p-6 relative">
        {/* 升级动画 */}
        {showLevelUp && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg z-10">
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <div className="text-3xl font-bold text-accent level-up-flash">
                升级！
              </div>
            </div>
          </div>
        )}

        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-sm text-muted">
              #{mission.id} · 第{mission.week}周第{mission.day}天
            </span>
            <h1 className="text-2xl font-bold mt-1">{mission.title}</h1>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-accent">
              +{mission.exp_reward} 经验
            </div>
            <div className="text-sm text-yellow-400">
              +{mission.coin_reward} 黑客币
            </div>
          </div>
        </div>

        {/* 剧情 */}
        <div className="bg-background/50 rounded-lg p-4 mb-4">
          <p className="text-muted italic">{mission.story}</p>
        </div>

        {/* 状态标签 */}
        <div className="mb-4">
          {status === 'completed' && (
            <span className="inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
              ✓ 已完成
            </span>
          )}
          {status === 'skipped' && (
            <span className="inline-block px-3 py-1 rounded-full bg-gray-500/20 text-gray-400 text-sm">
              ⊘ 已跳过
            </span>
          )}
          {status === 'pending' && (
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm">
              ○ 待完成
            </span>
          )}
        </div>

        {/* 元信息 */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-muted">难度:</span>
            <span className={`px-2 py-1 rounded ${
              mission.difficulty <= 2 ? 'bg-green-500/20 text-green-400' :
              mission.difficulty === 3 ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {difficultyLabels[mission.difficulty]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted">预计时间:</span>
            <span>{mission.estimated_minutes} 分钟</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted">类别:</span>
            <span className="text-primary-blue">
              {mission.category === 'eng' ? '工程能力' :
               mission.category === 'anal' ? '分析能力' :
               mission.category === 'ai' ? 'AI技术' :
               mission.category === 'offense' ? '攻击技术' :
               mission.category === 'defense' ? '防御技术' :
               '综合实战'}
            </span>
          </div>
          {mission.skill_point_reward > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-muted">技能点奖励:</span>
              <span className="text-purple-400">+{mission.skill_point_reward}</span>
            </div>
          )}
        </div>
      </div>

      {/* 学习内容 */}
      <div className="bg-card-bg border border-card-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">学习内容</h2>
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {mission.content_md}
          </ReactMarkdown>
        </div>
      </div>

      {/* 任务提交区域 */}
      {status === 'pending' && (
        <div className="bg-card-bg border border-card-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">完成任务</h2>
          <p className="text-muted mb-4">
            完成实践任务后，将你的输出结果粘贴到下方进行验证。
          </p>
          
          {/* 提示 */}
          {mission.check_pattern.hint && (
            <div className="bg-background/50 rounded-lg p-4 mb-4">
              <span className="text-sm text-muted">提示: </span>
              <span className="text-sm">{mission.check_pattern.hint}</span>
            </div>
          )}

          {/* 提交表单 */}
          <div className="space-y-4">
            <textarea
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
              className="w-full h-32 px-4 py-3 rounded-lg bg-background border border-card-border focus:border-primary-blue focus:outline-none transition-colors resize-none"
              placeholder="粘贴你的代码输出或答案..."
            />
            <div className="flex gap-4">
              <button
                onClick={handleSubmit}
                className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors font-semibold"
              >
                验证并提交
              </button>
              <button
                onClick={handleSkip}
                className="px-6 py-3 rounded-lg bg-gray-600 hover:bg-gray-600/80 transition-colors font-semibold"
              >
                跳过任务
              </button>
            </div>
          </div>

          {/* 结果 */}
          {result && (
            <div className={`mt-4 p-4 rounded-lg ${
              result.passed 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {result.message}
            </div>
          )}
        </div>
      )}

      {/* 用户状态（如果已登录） */}
      {profile && (
        <div className="bg-card-bg border border-card-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">当前状态</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-muted text-sm">等级</div>
              <div className="text-2xl font-bold text-primary-blue">
                Lv.{profile.level}
              </div>
            </div>
            <div>
              <div className="text-muted text-sm">经验</div>
              <div className="text-2xl font-bold">
                {profile.exp} / {nextExp}
              </div>
              <div className="mt-1 h-2 bg-background rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent exp-bar"
                  style={{ width: `${expPercent}%` }}
                />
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
          </div>
        </div>
      )}

      {/* 导航 */}
      <div className="flex justify-between">
        {mission.id > 1 && (
          <Link
            href={`/mission/${mission.week}/${mission.day > 1 ? mission.day - 1 : 7}`}
            className="text-muted hover:text-foreground transition-colors"
          >
            ← 上一个任务
          </Link>
        )}
        {mission.id < 168 && (
          <Link
            href={`/mission/${mission.day < 7 ? mission.week : mission.week + 1}/${mission.day < 7 ? mission.day + 1 : 1}`}
            className="text-muted hover:text-foreground transition-colors ml-auto"
          >
            下一个任务 →
          </Link>
        )}
      </div>
    </div>
  );
}