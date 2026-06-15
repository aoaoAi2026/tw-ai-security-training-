import type { Item } from '@/lib/types';

// 商店道具定义
export const shopItems: Item[] = [
  { id: 'exp_double', name: '双倍经验卡', price: 50, description: '下一个任务获得双倍经验', effect_type: 'exp_double_next' },
  { id: 'skip_mission', name: '跳过券', price: 100, description: '跳过任意一个任务（不获得奖励）', effect_type: 'skip_mission' },
  { id: 'show_hint', name: '提示卡', price: 30, description: '查看任务答案提示', effect_type: 'show_hint' },
  { id: 'luck_charm', name: '幸运符', price: 80, description: '下一个随机事件必定有好结果', effect_type: 'show_hint' },
];

export function getItemById(id: string): Item | undefined {
  return shopItems.find(item => item.id === id);
}
