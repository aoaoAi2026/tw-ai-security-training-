import type { RandomEvent } from '@/lib/types';

// 随机事件库
export const randomEvents: RandomEvent[] = [
  {
    id: 1,
    title: '神秘导师',
    description: '一位神秘导师注意到了你的学习进度...',
    question: '网络安全的三要素是什么？（Confidentiality, Integrity, Availability）',
    answer: 'CIA',
    exp_reward: 30,
  },
  {
    id: 2,
    title: '漏洞赏金',
    description: '你在练习中意外发现了一个真实漏洞...',
    question: 'SQL注入的防御方法有哪些？（Prepared Statements / Parameterized Queries）',
    answer: 'prepared',
    exp_reward: 50,
  },
  {
    id: 3,
    title: '代码review',
    description: '你的代码被安全专家review了...',
    question: 'XSS攻击的三种类型？（Reflected, Stored, DOM-based）',
    answer: 'reflected',
    exp_reward: 40,
  },
  {
    id: 4,
    title: 'CTF胜利',
    description: '你和团队在CTF比赛中获胜了！',
    question: 'RSA加密算法基于什么数学难题？（大整数分解）',
    answer: 'factor',
    exp_reward: 60,
  },
  {
    id: 5,
    title: '论文启发',
    description: '读到一篇启发性的安全论文...',
    question: '对抗样本研究中常用的攻击方法FGSM的全称？（Fast Gradient Sign Method）',
    answer: 'fast',
    exp_reward: 35,
  },
  {
    id: 6,
    title: '工具优化',
    description: '你优化了一个安全工具的性能...',
    question: 'IDS/IPS中，Snort是基于什么协议分析的？（规则/签名）',
    answer: 'rule',
    exp_reward: 30,
  },
  {
    id: 7,
    title: 'APT追踪',
    description: '你参与了一次APT追踪行动...',
    question: 'APT全称是什么？（Advanced Persistent Threat）',
    answer: 'advanced',
    exp_reward: 45,
  },
  {
    id: 8,
    title: '加密挑战',
    description: '破解一个加密挑战...',
    question: 'AES加密支持哪些密钥长度？（128/192/256位）',
    answer: '128',
    exp_reward: 40,
  },
];

/**
 * 确定性随机事件选择
 * 使用用户ID和日期生成种子，确保同一用户同一天看到相同事件
 */
export function getRandomEventForToday(userId: string, date: string): RandomEvent {
  // 简单的哈希函数
  const hash = userId.split('').reduce((acc, char, i) => {
    return acc + char.charCodeAt(0) * (i + 1);
  }, 0) + date.split('-').reduce((acc, num) => acc + parseInt(num) * 31, 0);

  // 使用哈希值选择事件
  const index = Math.abs(hash) % randomEvents.length;
  return randomEvents[index];
}
