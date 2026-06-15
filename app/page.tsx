'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <div className="py-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="text-primary-blue">AI安全特工</span>
          <span className="text-foreground"> · </span>
          <span className="text-primary-red">星盾训练营</span>
        </h1>
        
        <p className="text-xl text-muted max-w-3xl mx-auto mb-8">
          24周 × 7天 = 168个任务，将AI网络安全学习计划转化为角色扮演闯关游戏。
          完成任务获取经验、升级、解锁技能树，在游戏化激励下坚持学习。
        </p>

        {/* CTA 按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/auth/register"
            className="px-8 py-4 text-lg font-semibold rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors"
          >
            开始训练
          </Link>
          <Link
            href="/missions"
            className="px-8 py-4 text-lg font-semibold rounded-lg bg-card-bg border border-card-border hover:border-primary-blue transition-colors"
          >
            浏览任务
          </Link>
        </div>

        {/* 特性卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">168个任务</h3>
            <p className="text-muted">严格对应24周学习计划</p>
          </div>
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-4xl mb-4">⚔️</div>
            <h3 className="text-xl font-semibold mb-2">经验等级</h3>
            <p className="text-muted">完成任务升级解锁技能</p>
          </div>
          <div className="bg-card-bg border border-card-border rounded-lg p-6">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold mb-2">成就系统</h3>
            <p className="text-muted">里程碑奖励激励坚持</p>
          </div>
        </div>
      </div>

      {/* 阵营介绍 */}
      <div className="py-16 px-4 bg-card-bg/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">选择你的阵营</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card-bg border-2 border-primary-blue rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary-blue mb-4">🛡️ 蓝队 · 防御方</h3>
              <p className="text-muted mb-4">
                专注于安全分析、威胁检测、应急响应。
                保护系统免受攻击，守护数字世界。
              </p>
              <ul className="text-sm text-muted space-y-2">
                <li>• 安全日志分析</li>
                <li>• 入侵检测系统 (IDS/IPS)</li>
                <li>• 威胁情报分析</li>
                <li>• 应急响应与取证</li>
              </ul>
            </div>
            <div className="bg-card-bg border-2 border-primary-red rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary-red mb-4">⚔️ 红队 · 攻击方</h3>
              <p className="text-muted mb-4">
                专注于渗透测试、漏洞挖掘、攻击模拟。
                发现弱点，帮助加固防线。
              </p>
              <ul className="text-sm text-muted space-y-2">
                <li>• 渗透测试</li>
                <li>• 漏洞挖掘与利用</li>
                <li>• 社会工程学</li>
                <li>• 攻防对抗演练</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 学习路径预览 */}
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">学习路径预览</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { week: '1-8周', title: '基础阶段', desc: 'Python/网络/数学/特征工程', icon: '📚' },
              { week: '9-12周', title: '机器学习', desc: 'ML/深度学习/异常检测', icon: '🤖' },
              { week: '13-18周', title: 'AI安全', desc: '对抗攻防/LLM安全', icon: '🔐' },
              { week: '19-24周', title: '综合实战', desc: 'MLOps/靶场/毕业项目', icon: '🎓' },
            ].map((phase, i) => (
              <div key={i} className="bg-card-bg border border-card-border rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">{phase.icon}</div>
                <div className="text-sm text-primary-blue mb-1">{phase.week}</div>
                <div className="font-semibold mb-1">{phase.title}</div>
                <div className="text-xs text-muted">{phase.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部CTA */}
      <div className="py-16 px-4 text-center bg-card-bg/50">
        <h2 className="text-2xl font-bold mb-4">准备好开始了吗？</h2>
        <p className="text-muted mb-8 max-w-xl mx-auto">
          每天学习1-2小时，24周后你将具备AI安全领域的实战能力。
        </p>
        <Link
          href="/auth/register"
          className="px-8 py-4 text-lg font-semibold rounded-lg bg-accent hover:bg-accent/80 transition-colors"
        >
          立即加入训练营
        </Link>
      </div>
    </div>
  );
}