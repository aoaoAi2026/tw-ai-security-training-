// ========== 任务 ==========
export interface Mission {
  id: number;                         // 1~168
  week: number;                       // 1~24
  day: number;                        // 1~7
  title: string;
  story: string;
  content_md: string;
  check_pattern: {
    type: 'regex' | 'exact' | 'contains';
    pattern: string;
    hint?: string;
  };
  exp_reward: number;                // 基础奖励
  coin_reward: number;
  skill_point_reward: number;         // 难度>=4时为1，否则为0
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimated_minutes: number;
  category: 'eng' | 'anal' | 'ai' | 'offense' | 'defense' | '综合';
}

// ========== 用户资料 ==========
export interface UserProfile {
  id: string;                        // UUID，来自 auth.users.id
  nickname: string;
  avatar_url?: string;
  level: number;
  exp: number;                       // 当前等级剩余经验（不含已升级的经验）
  hacker_coins: number;
  skill_points: number;
  faction: 'blue' | 'red' | null;    // null 表示尚未选择阵营
  created_at: string;                 // ISO 时间戳
  updated_at: string;                 // ISO 时间戳，用于合并冲突判断
}

// ========== 任务状态 ==========
export type MissionStatus = 'pending' | 'completed' | 'skipped';

export interface MissionProgress {
  mission_id: number;
  status: MissionStatus;
  completed_at?: string;             // ISO 时间戳
  code_submission?: string;
  updated_at: string;                 // ISO 时间戳，用于合并冲突判断
}

// ========== 技能 ==========
export interface Skill {
  id: string;
  name: string;
  category: 'eng' | 'anal' | 'ai' | 'offense' | 'defense' | '综合';
  required_level: number;
  cost: number;                      // 消耗的技能点
  description: string;
  effect: {
    exp_bonus_percent: number;       // 0.05 表示 +5%
  };
}

// ========== 道具 ==========
export interface Item {
  id: string;
  name: string;
  price: number;
  description: string;
  effect_type: 'exp_double_next' | 'skip_mission' | 'show_hint';
}

export interface ItemInventory {
  [itemId: string]: number;          // itemId → 库存数量
}

// 激活状态：哪些效果当前生效（存于 localStorage，不同步到云端）
export interface ActiveEffects {
  exp_double_next: boolean;           // 下一个任务是否双倍经验
}

// ========== 成就 ==========
export interface Achievement {
  id: string;                        // achievement_id，如 first_blood
  name: string;
  description: string;
  icon: string;                      // emoji 或 SVG 路径
  condition: {
    type: 'mission_count' | 'week_complete' | 'skill_count' | 'level_reach' | 'custom';
    value: number;                   // 达成阈值
  };
  reward_exp: number;
  reward_coins: number;
  one_time: boolean;                 // true = 只能获得一次
}

// ========== 随机事件 ==========
export interface RandomEvent {
  id: number;
  title: string;
  description: string;
  question: string;
  answer: string;                    // 用于比对（不区分大小写）
  exp_reward: number;
}

// ========== Store 状态 ==========
export interface UserStoreState {
  profile: UserProfile | null;
  missionsProgress: Record<number, MissionProgress>;
  skills: string[];
  itemInventory: ItemInventory;
  achievements: string[];
  activeEffects: ActiveEffects;
  lastEventDate: string | null;
  completedEventIdsToday: number[];
  isLoading: boolean;
}