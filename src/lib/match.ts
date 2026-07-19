import { FALLBACK, ORACLE, type OracleEntry, type Topic } from "../data/oracle";

/** 从口语输入里嗅探主题，用于关键词命中不足时兜底 */
const TOPIC_HINTS: Record<Topic, string[]> = {
  work: ["工作", "上班", "老板", "领导", "同事", "加班", "职场", "项目", "公司", "开会", "绩效", "打工"],
  study: ["学习", "考试", "考研", "读书", "论文", "老师", "上课", "作业", "成绩", "学校", "专业"],
  relationship: ["朋友", "恋爱", "对象", "男朋友", "女朋友", "喜欢的人", "分手", "吵架", "关系", "社交", "同学", "室友"],
  family: ["父母", "爸妈", "爸爸", "妈妈", "家里", "家人", "亲戚", "孩子", "结婚", "催婚", "家庭"],
  money: ["钱", "工资", "房子", "房贷", "花呗", "存款", "穷", "债", "收入", "涨薪", "副业"],
  anxiety: ["焦虑", "烦", "累", "睡不着", "压力", "难受", "崩溃", "emo", "抑郁", "害怕", "担心", "迷茫", "内耗"],
  choice: ["选择", "纠结", "要不要", "该不该", "犹豫", "选哪个", "怎么选", "岔路", "决定"],
  self: ["自己", "我是不是", "自卑", "自信", "性格", "改变", "成长", "意义", "价值"],
};

function detectTopics(input: string): Set<Topic> {
  const found = new Set<Topic>();
  for (const [topic, hints] of Object.entries(TOPIC_HINTS) as [Topic, string[]][]) {
    if (hints.some((h) => input.includes(h))) found.add(topic);
  }
  return found;
}

export interface MatchResult {
  entry: OracleEntry;
  matched: boolean;
}

const recentTexts: string[] = [];

function remember(entry: OracleEntry) {
  recentTexts.push(entry.text);
  if (recentTexts.length > 5) recentTexts.shift();
}

/**
 * 关键词精确命中权重最高，主题命中次之；
 * 同分时避开最近出过的条目，再随机挑一条，保证重复提问不总给同一句。
 */
export function matchOracle(rawInput: string): MatchResult {
  const input = rawInput.trim();
  if (!input) return { entry: FALLBACK, matched: false };

  const topics = detectTopics(input);
  const scored = ORACLE.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      if (input.includes(kw)) score += 10 + kw.length;
    }
    for (const t of entry.topics) {
      if (topics.has(t)) score += 3;
    }
    return { entry, score };
  }).filter((s) => s.score > 0);

  if (scored.length === 0) return { entry: FALLBACK, matched: false };

  scored.sort((a, b) => b.score - a.score);
  const top = scored[0].score;
  let pool = scored.filter((s) => s.score >= top - 2 && !recentTexts.includes(s.entry.text));
  if (pool.length === 0) pool = scored.filter((s) => s.score === top);

  const pick = pool[Math.floor(Math.random() * pool.length)].entry;
  remember(pick);
  return { entry: pick, matched: true };
}
