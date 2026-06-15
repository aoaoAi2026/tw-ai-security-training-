import missionsData from '@/data/missions.json';
import type { Mission } from '@/lib/types';
import MissionContent from '@/components/mission/MissionContent';
import { notFound } from 'next/navigation';

interface MissionDetailPageProps {
  params: Promise<{
    week: string;
    day: string;
  }>;
}

export default async function MissionDetailPage({ params }: MissionDetailPageProps) {
  const { week, day } = await params;
  const weekNum = parseInt(week, 10);
  const dayNum = parseInt(day, 10);

  if (weekNum < 1 || weekNum > 24 || dayNum < 1 || dayNum > 7) {
    notFound();
  }

  const missions = missionsData as Mission[];
  const mission = missions.find(m => m.week === weekNum && m.day === dayNum);

  if (!mission) {
    notFound();
  }

  return (
    <div className="min-h-[calc(100vh-64px)] p-8">
      <div className="max-w-4xl mx-auto">
        <MissionContent mission={mission} />
      </div>
    </div>
  );
}