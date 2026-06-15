import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-4">404</div>
        <h1 className="text-2xl font-bold mb-4">页面未找到</h1>
        <p className="text-muted mb-8">
          你访问的页面不存在或已被移除
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors font-semibold"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}