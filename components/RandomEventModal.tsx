'use client';

import { useState } from 'react';
import { useUserStore } from '@/lib/store/userStore';
import { getRandomEventForToday } from '@/data/events';

export default function RandomEventModal() {
  const { 
    profile, 
    checkNewDay, 
    completedEventIdsToday, 
    addCompletedEvent,
    updateProfile,
  } = useUserStore();

  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [correct, setCorrect] = useState(false);

  // 检查是否需要显示事件
  checkNewDay();

  const today = new Date().toISOString().split('T')[0];
  const dailyEvent = profile ? getRandomEventForToday(profile.id, today) : null;
  const shouldShow = dailyEvent && !completedEventIdsToday.includes(dailyEvent.id);

  const handleSubmit = () => {
    if (!dailyEvent) return;

    const isCorrect = answer.toLowerCase().includes(dailyEvent.answer.toLowerCase());
    setCorrect(isCorrect);
    setShowResult(true);

    if (isCorrect) {
      addCompletedEvent(dailyEvent.id);
      updateProfile({
        exp: (profile?.exp || 0) + dailyEvent.exp_reward,
      });
    }
  };

  if (!shouldShow || !dailyEvent) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-card-bg border border-card-border rounded-lg p-6 max-w-md w-full">
        {showResult ? (
          <div className="text-center">
            <div className="text-6xl mb-4">
              {correct ? '🎉' : '😅'}
            </div>
            <h2 className={`text-2xl font-bold mb-4 ${correct ? 'text-accent' : 'text-yellow-400'}`}>
              {correct ? '回答正确！' : '答错了'}
            </h2>
            {correct && (
              <p className="text-accent text-xl">
                +{dailyEvent.exp_reward} 经验
              </p>
            )}
            {!correct && (
              <p className="text-muted text-sm mt-2">
                正确答案：{dailyEvent.answer}
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary-blue">
                🎲 每日随机事件
              </h2>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold mb-2">{dailyEvent.title}</h3>
              <p className="text-muted text-sm mb-4">{dailyEvent.description}</p>
            </div>

            <div className="bg-background/50 rounded-lg p-4 mb-4">
              <p className="text-sm text-muted mb-2">问题：</p>
              <p className="font-medium">{dailyEvent.question}</p>
            </div>

            <div className="mb-4">
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="输入你的答案..."
                className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:border-primary-blue focus:outline-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!answer.trim()}
              className="w-full py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              提交答案 (+{dailyEvent.exp_reward} 经验)
            </button>

            <p className="text-xs text-muted text-center mt-4">
              答对获得经验，答错也不亏
            </p>
          </>
        )}
      </div>
    </div>
  );
}