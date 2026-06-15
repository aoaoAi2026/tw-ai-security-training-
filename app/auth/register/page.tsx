'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useUserStore } from '@/lib/store/userStore';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { setProfile, setExpDoubleNext } = useUserStore();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('两次密码不一致');
      return;
    }

    if (password.length < 6) {
      setError('密码至少需要6位');
      return;
    }

    setLoading(true);

    // 检查是否有 Supabase 配置
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      // 模拟注册模式
      setTimeout(() => {
        setProfile({
          id: 'demo-user-' + Date.now(),
          nickname: email.split('@')[0] || '特工',
          level: 1,
          exp: 0,
          hacker_coins: 100,
          skill_points: 0,
          faction: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        setExpDoubleNext(false);
        router.push('/dashboard');
        router.refresh();
      }, 500);
      return;
    }

    try {
      const { supabaseBrowserClient } = await import('@/lib/supabase/client');
      const supabase = supabaseBrowserClient();

      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('注册失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-card-bg border border-card-border rounded-lg p-8">
          <h1 className="text-2xl font-bold text-center mb-6">注册特工账号</h1>

          {/* 演示模式提示 */}
          <div className="bg-primary-blue/20 border border-primary-blue/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-center">
              <span className="text-primary-blue font-semibold">演示模式：</span>
              未配置Supabase，使用本地演示账号
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                邮箱
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-card-border focus:border-primary-blue focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                密码
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-card-border focus:border-primary-blue focus:outline-none transition-colors"
                placeholder="至少6位"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                确认密码
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-card-border focus:border-primary-blue focus:outline-none transition-colors"
                placeholder="再次输入密码"
              />
            </div>

            {error && (
              <div className="text-primary-red text-sm text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {loading ? '注册中...' : '注册'}
            </button>
          </form>

          <div className="mt-6 text-center text-muted">
            已有账号？{' '}
            <Link href="/auth/login" className="text-primary-blue hover:underline">
              登录
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}