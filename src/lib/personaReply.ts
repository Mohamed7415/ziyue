import { PERSONAS, type PersonaQuote } from "../data/personas";
import type { PersonId } from "../data/people";

export interface PersonaReply {
  /** 语录气泡前的口语垫话（仅无命中时出现） */
  filler?: string;
  quote: PersonaQuote;
}

const recent = new Map<PersonId, string[]>();

function remember(id: PersonId, text: string) {
  const list = recent.get(id) ?? [];
  list.push(text);
  if (list.length > 3) list.shift();
  recent.set(id, list);
}

export function personaReply(id: PersonId, rawInput: string): PersonaReply {
  const persona = PERSONAS[id]!;
  const input = rawInput.trim();

  let best: PersonaQuote | null = null;
  let bestScore = 0;
  for (const q of persona.quotes) {
    let score = 0;
    for (const kw of q.keywords) {
      if (input.includes(kw)) score += 10 + kw.length;
    }
    if (score > bestScore) {
      best = q;
      bestScore = score;
    }
  }

  if (best) {
    remember(id, best.text);
    return { quote: best };
  }

  const seen = recent.get(id) ?? [];
  const pool = persona.quotes.filter((q) => !seen.includes(q.text));
  const quote = (pool.length > 0 ? pool : persona.quotes)[
    Math.floor(Math.random() * (pool.length > 0 ? pool.length : persona.quotes.length))
  ];
  remember(id, quote.text);
  const filler = persona.fallbacks[Math.floor(Math.random() * persona.fallbacks.length)];
  return { filler, quote };
}
