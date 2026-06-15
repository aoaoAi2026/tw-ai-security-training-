'use client';

import Link from "next/link";
import { useUserStore } from "@/lib/store/userStore";
import { expThreshold } from "@/lib/mission/checker";
import RandomEventModal from "@/components/RandomEventModal";

export default function Navbar() {
  const { profile, activeEffects } = useUserStore();

  const nextExp = profile ? expThreshold(profile.level) : 100;
  const expPercent = profile ? Math.round((profile.exp / nextExp) * 100) : 0;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-card-bg border-b border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-primary-blue">
                星盾训练营
              </span>
            </Link>

            {/* 导航链接 */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-muted hover:text-foreground transition-colors">
                仪表盘
              </Link>
              <Link href="/missions" className="text-muted hover:text-foreground transition-colors">
                任务
              </Link>
              <Link href="/map" className="text-muted hover:text-foreground transition-colors">
                地图
              </Link>
              <Link href="/skills" className="text-muted hover:text-foreground transition-colors">
                技能
              </Link>
              <Link href="/shop" className="text-muted hover:text-foreground transition-colors">
                商店
              </Link>
              <Link href="/achievements" className="text-muted hover:text-foreground transition-colors">
                成就
              </Link>
              <Link href="/help" className="text-muted hover:text-foreground transition-colors">
                帮助
              </Link>
            </div>

            {/* 用户状态 */}
            <div className="flex items-center gap-4">
              {profile ? (
                <>
                  {/* 经验条 */}
                  <div className="hidden sm:flex items-center gap-2 mr-4">
                    <span className="text-sm font-semibold text-primary-blue">
                      Lv.{profile.level}
                    </span>
                    <div className="w-24 h-2 bg-background rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-accent exp-bar ${activeEffects.exp_double_next ? 'bg-yellow-400' : ''}`}
                        style={{ width: `${expPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* 金币 */}
                  <div className="hidden sm:flex items-center gap-1 text-yellow-400">
                    <span>🪙</span>
                    <span className="font-semibold">{profile.hacker_coins}</span>
                  </div>

                  {/* 用户菜单 */}
                  <Link
                    href="/dashboard"
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-card-bg border border-card-border hover:border-primary-blue transition-colors"
                  >
                    {profile.nickname || '特工'}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-card-bg transition-colors"
                  >
                    登录
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors"
                  >
                    注册
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 随机事件弹窗 */}
      {profile && <RandomEventModal />}
    </>
  );
}