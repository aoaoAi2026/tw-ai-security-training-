import type { Mission } from '@/lib/types';

/**
 * 验证用户提交内容是否满足任务的验收条件
 * @param mission 任务定义
 * @param submission 用户提交的代码/输出
 * @returns 是否通过验证
 */
export function checkMissionCompletion(
  mission: Mission,
  submission: string
): { passed: boolean; message: string } {
  const { check_pattern, title } = mission;

  if (!submission || submission.trim().length === 0) {
    return { passed: false, message: '请提交你的代码或输出结果' };
  }

  const normalizedSubmission = submission.toLowerCase().trim();

  switch (check_pattern.type) {
    case 'exact':
      // 精确匹配
      if (normalizedSubmission === check_pattern.pattern.toLowerCase()) {
        return { passed: true, message: `✓ 验证通过：${title}` };
      }
      return { passed: false, message: '内容不匹配，请检查后重新提交' };

    case 'contains':
      // 包含关键字
      const keywords = check_pattern.pattern.toLowerCase().split('/');
      const missing = keywords.filter(k => !normalizedSubmission.includes(k));
      if (missing.length === 0) {
        return { passed: true, message: `✓ 验证通过：${title}` };
      }
      return {
        passed: false,
        message: `缺少关键字: ${missing.join(', ')}`
      };

    case 'regex':
      // 正则匹配
      try {
        const regex = new RegExp(check_pattern.pattern, 'i');
        if (regex.test(submission)) {
          return { passed: true, message: `✓ 验证通过：${title}` };
        }
        return {
          passed: false,
          message: check_pattern.hint || '正则表达式不匹配'
        };
      } catch {
        return { passed: false, message: '验证规则出错，请联系管理员' };
      }

    default:
      return { passed: false, message: '未知的验证类型' };
  }
}

/**
 * 计算升级所需经验值
 * 当前: exp, 升级后: exp - threshold(level) + threshold(level+1)
 * 公式: threshold(n) = 100 * n^1.5 (约等于)
 */
export function expThreshold(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5));
}

export function totalExpForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += expThreshold(i);
  }
  return total;
}

export function levelFromTotalExp(totalExp: number): number {
  let level = 1;
  let exp = totalExp;
  while (exp >= expThreshold(level)) {
    exp -= expThreshold(level);
    level++;
  }
  return level;
}

/**
 * 处理任务完成：计算奖励和升级
 */
export function calculateRewards(
  mission: Mission,
  currentLevel: number,
  currentExp: number,
  skillBonusPercent: number = 0,
  expDoubleActive: boolean = false
): {
  expGained: number;
  coinsGained: number;
  skillPointsGained: number;
  leveledUp: boolean;
  newLevel: number;
  newExp: number;
} {
  // 计算经验加成
  let expGained = mission.exp_reward;
  if (skillBonusPercent > 0) {
    expGained = Math.floor(expGained * (1 + skillBonusPercent));
  }
  if (expDoubleActive) {
    expGained *= 2;
  }

  const coinsGained = mission.coin_reward;
  const skillPointsGained = mission.skill_point_reward;

  // 计算升级
  let newExp = currentExp + expGained;
  let newLevel = currentLevel;
  let leveledUp = false;

  while (newExp >= expThreshold(newLevel)) {
    newExp -= expThreshold(newLevel);
    newLevel++;
    leveledUp = true;
  }

  return {
    expGained,
    coinsGained,
    skillPointsGained,
    leveledUp,
    newLevel,
    newExp,
  };
}
