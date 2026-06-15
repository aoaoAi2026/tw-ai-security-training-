import type { Skill } from '@/lib/types';

// 技能树定义
export const skills: Skill[] = [
  // 工程能力
  { id: 'eng_1', name: 'Python基础', category: 'eng', required_level: 1, cost: 0, description: '掌握Python基础语法', effect: { exp_bonus_percent: 0 } },
  { id: 'eng_2', name: '网络编程', category: 'eng', required_level: 3, cost: 1, description: '理解TCP/IP协议', effect: { exp_bonus_percent: 0.02 } },
  { id: 'eng_3', name: '并发处理', category: 'eng', required_level: 5, cost: 2, description: '掌握多线程/异步编程', effect: { exp_bonus_percent: 0.05 } },
  { id: 'eng_4', name: '代码审计', category: 'eng', required_level: 8, cost: 3, description: '发现代码中的安全漏洞', effect: { exp_bonus_percent: 0.08 } },

  // 分析能力
  { id: 'anal_1', name: '数据分析', category: 'anal', required_level: 2, cost: 1, description: '掌握Pandas/NumPy', effect: { exp_bonus_percent: 0.02 } },
  { id: 'anal_2', name: '可视化', category: 'anal', required_level: 4, cost: 1, description: '数据可视化技能', effect: { exp_bonus_percent: 0.03 } },
  { id: 'anal_3', name: '特征工程', category: 'anal', required_level: 6, cost: 2, description: '高效特征提取', effect: { exp_bonus_percent: 0.05 } },
  { id: 'anal_4', name: '威胁分析', category: 'anal', required_level: 10, cost: 3, description: '深度威胁情报分析', effect: { exp_bonus_percent: 0.1 } },

  // AI技术
  { id: 'ai_1', name: '机器学习基础', category: 'ai', required_level: 3, cost: 1, description: '掌握ML基础算法', effect: { exp_bonus_percent: 0.03 } },
  { id: 'ai_2', name: '深度学习', category: 'ai', required_level: 6, cost: 2, description: '掌握神经网络', effect: { exp_bonus_percent: 0.05 } },
  { id: 'ai_3', name: '对抗机器学习', category: 'ai', required_level: 12, cost: 4, description: '理解对抗攻防', effect: { exp_bonus_percent: 0.1 } },
  { id: 'ai_4', name: '大模型安全', category: 'ai', required_level: 15, cost: 5, description: 'LLM安全专家', effect: { exp_bonus_percent: 0.15 } },

  // 攻击技术
  { id: 'offense_1', name: '信息收集', category: 'offense', required_level: 2, cost: 1, description: 'OSINT技能', effect: { exp_bonus_percent: 0.02 } },
  { id: 'offense_2', name: '漏洞利用', category: 'offense', required_level: 7, cost: 2, description: '渗透测试技能', effect: { exp_bonus_percent: 0.05 } },
  { id: 'offense_3', name: '高级渗透', category: 'offense', required_level: 12, cost: 3, description: '复杂环境渗透', effect: { exp_bonus_percent: 0.1 } },

  // 防御技术
  { id: 'defense_1', name: '日志分析', category: 'defense', required_level: 2, cost: 1, description: '安全日志分析', effect: { exp_bonus_percent: 0.02 } },
  { id: 'defense_2', name: '入侵检测', category: 'defense', required_level: 6, cost: 2, description: 'IDS/IPS部署', effect: { exp_bonus_percent: 0.05 } },
  { id: 'defense_3', name: '应急响应', category: 'defense', required_level: 10, cost: 3, description: '事件响应能力', effect: { exp_bonus_percent: 0.08 } },
  { id: 'defense_4', name: '威胁狩猎', category: 'defense', required_level: 15, cost: 4, description: '主动威胁发现', effect: { exp_bonus_percent: 0.12 } },
];

export function getSkillById(id: string): Skill | undefined {
  return skills.find(s => s.id === id);
}

export function getSkillsByCategory(category: Skill['category']): Skill[] {
  return skills.filter(s => s.category === category);
}

export function canUnlockSkill(skill: Skill, level: number, skillPoints: number): boolean {
  return level >= skill.required_level && skillPoints >= skill.cost && skill.cost > 0;
}

export function calculateTotalBonus(unlockedSkills: string[]): number {
  return unlockedSkills.reduce((total, skillId) => {
    const skill = getSkillById(skillId);
    return total + (skill?.effect.exp_bonus_percent || 0);
  }, 0);
}
