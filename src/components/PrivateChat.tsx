import { useEffect, useRef, useState } from "react";
import { peopleById, type PersonId, type Person } from "../data/people";
import { PERSONAS } from "../data/personas";
import { matchOracle } from "../lib/match";
import { personaReply } from "../lib/personaReply";
import { Avatar } from "./Avatar";
import { DetailSheet, type DetailData } from "./DetailSheet";

interface DmMessage {
  role: "user" | "peer";
  text: string;
  source?: string;
  detail?: DetailData;
}

const KONGZI_GREETING = "来了。近来何事扰心？直说无妨。";

const SUGGESTIONS = [
  "工作没起色，想裸辞又不敢",
  "爸妈天天催婚，说不通",
  "总觉得自己不如别人",
  "为说错的一句话后悔到睡不着",
];

function dmKey(id: PersonId) {
  return `ziyue.dm.${id}.v1`;
}

function greetingOf(id: PersonId): string {
  if (id === "kongzi") return KONGZI_GREETING;
  return PERSONAS[id]?.greeting ?? "你说。";
}

function loadDm(id: PersonId): DmMessage[] {
  try {
    const raw = localStorage.getItem(dmKey(id));
    if (raw) {
      const arr = JSON.parse(raw) as DmMessage[];
      if (Array.isArray(arr) && arr.length > 0) return arr;
    }
  } catch {
    /* 损坏则重置 */
  }
  return [{ role: "peer", text: greetingOf(id) }];
}

export function PrivateChat({
  personId,
  onOpenProfile,
}: {
  personId: PersonId;
  onOpenProfile: (p: Person) => void;
}) {
  const [messages, setMessages] = useState<DmMessage[]>(() => loadDm(personId));
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [detail, setDetail] = useState<DetailData | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const peer = peopleById[personId];

  useEffect(() => {
    setMessages(loadDm(personId));
    setInput("");
    setTyping(false);
  }, [personId]);

  useEffect(() => {
    localStorage.setItem(dmKey(personId), JSON.stringify(messages));
  }, [messages, personId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function pushPeer(items: DmMessage[], doneAfterMs: number) {
    let delay = 1100;
    for (const item of items) {
      setTimeout(() => setMessages((m) => [...m, item]), delay);
      delay += 900;
    }
    setTimeout(() => setTyping(false), delay - 900 + doneAfterMs);
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setTyping(true);

    if (personId === "kongzi") {
      const { entry } = matchOracle(trimmed);
      pushPeer(
        [
          {
            role: "peer",
            text: entry.text,
            source: entry.source,
            detail: {
              text: entry.text,
              source: entry.source,
              translation: entry.translation,
              note: entry.advice,
            },
          },
          { role: "peer", text: entry.advice },
        ],
        0,
      );
    } else {
      const { filler, quote } = personaReply(personId, trimmed);
      const items: DmMessage[] = [];
      if (filler) items.push({ role: "peer", text: filler });
      items.push({
        role: "peer",
        text: quote.text,
        source: quote.source,
        detail: {
          text: quote.text,
          source: quote.source,
          translation: quote.translation,
          note: quote.reply,
        },
      });
      items.push({ role: "peer", text: quote.reply });
      pushPeer(items, 0);
    }
  }

  const showSuggestions = personId === "kongzi" && messages.length <= 1;

  return (
    <div className="chat-body">
      <div className="msg-scroll">
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div className="msg-row mine" key={i}>
              <div className="bubble mine">{msg.text}</div>
            </div>
          ) : (
            <div className="msg-row" key={i}>
              <span className="avatar-btn" onClick={() => onOpenProfile(peer)}>
                <Avatar person={peer} size={38} />
              </span>
              <div className="msg-main">
                <div
                  className={`bubble${personId === "kongzi" ? " master" : ""}${msg.detail ? " tappable" : ""}`}
                  onClick={msg.detail ? () => setDetail(msg.detail!) : undefined}
                >
                  {msg.text}
                  {msg.source && <div className="bubble-source">{msg.source}</div>}
                </div>
              </div>
            </div>
          ),
        )}
        {typing && (
          <div className="typing-row">
            <Avatar person={peer} size={34} />
            <div className="typing-bubble">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          </div>
        )}
        {showSuggestions && !typing && (
          <div className="suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="suggestion" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="dm-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send(input);
          }}
          placeholder={
            personId === "kongzi" ? "说说你的处境，比如：要不要辞职…" : `和${peer.name}说点什么…`
          }
          maxLength={120}
        />
        <button className="send-btn" disabled={!input.trim() || typing} onClick={() => send(input)}>
          问
        </button>
      </div>

      {detail && <DetailSheet data={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
