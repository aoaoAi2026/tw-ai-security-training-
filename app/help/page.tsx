export default function HelpPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">帮助中心</h1>

        <div className="space-y-8">
          {/* 快速开始 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">快速开始</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">1. 登录/注册</h3>
                <p className="text-muted">点击右上角登录按钮。演示模式：直接输入邮箱和密码即可体验</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">2. 完成任务</h3>
                <ol className="text-muted list-decimal list-inside space-y-1">
                  <li>进入「任务」页面，选择要完成的任务</li>
                  <li>阅读任务内容和实践要求</li>
                  <li>完成实践后，在任务详情页粘贴你的代码或答案</li>
                  <li>点击「验证并提交」</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold mb-2">3. 升级机制</h3>
                <p className="text-muted">
                  每完成一个任务获得经验值。经验值达到阈值自动升级。
                  等级越高，解锁的技能越多。
                </p>
              </div>
            </div>
          </section>

          {/* 技能树 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">技能树</h2>
            <div className="space-y-2 text-muted">
              <p>• 进入「技能」页面</p>
              <p>• 消耗技能点解锁技能</p>
              <p>• 技能提供经验加成</p>
            </div>
          </section>

          {/* 商店 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">商店</h2>
            <div className="space-y-2 text-muted">
              <p>• 用黑客币购买道具</p>
              <p>• 双倍经验卡：下一个任务经验翻倍</p>
              <p>• 跳过券：跳过困难任务</p>
            </div>
          </section>

          {/* 成就 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">成就</h2>
            <div className="space-y-2 text-muted">
              <p>• 完成特定目标解锁成就</p>
              <p>• 成就提供额外经验和金币奖励</p>
            </div>
          </section>

          {/* 验证说明 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">任务验证说明</h2>
            <p className="text-muted mb-4">任务验证支持三种方式：</p>
            <ul className="space-y-2 text-muted">
              <li>• <strong>contains</strong>: 检查是否包含关键字（多个关键字用 / 分隔）</li>
              <li>• <strong>regex</strong>: 使用正则表达式匹配</li>
              <li>• <strong>exact</strong>: 精确匹配</li>
            </ul>
            <p className="text-muted mt-4">每个任务详情页都有提示信息。</p>
          </section>

          {/* 常见问题 */}
          <section className="bg-card-bg border border-card-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">常见问题</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Q: 如何获得技能点？</h3>
                <p className="text-muted">A: 完成难度大于等于4的任务可获得技能点奖励。</p>
              </div>
              <div>
                <h3 className="font-semibold">Q: 跳过任务会怎样？</h3>
                <p className="text-muted">A: 跳过的任务不获得任何奖励，但可以在成就统计中被标记。</p>
              </div>
              <div>
                <h3 className="font-semibold">Q: 随机事件每天都有吗？</h3>
                <p className="text-muted">A: 是的，每天登录后会触发一次随机问答事件，答对获得额外经验。</p>
              </div>
              <div>
                <h3 className="font-semibold">Q: 数据会保存吗？</h3>
                <p className="text-muted">A: 当前为演示模式，数据保存在浏览器本地存储中。配置Supabase后可实现云端同步。</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}