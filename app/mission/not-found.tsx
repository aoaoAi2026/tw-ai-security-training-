import Link from 'next/link';

export default function MissionNotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-2xl font-bold mb-4">任务不存在</h1>
        <p className="text-muted mb-8">
          该任务编号不存在或已被移除
        </p>
        <Link
          href="/missions"
          className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/80 transition-colors font-semibold"
        >
          浏览任务列表
        </Link>
      </div>
    </div>
  );
}