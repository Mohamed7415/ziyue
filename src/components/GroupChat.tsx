import { useEffect, useMemo, useRef, useState } from "react";
import { SCENES, type ScriptMessage } from "../data/script";
import { peopleById, type PersonId, type Person } from "../data/people";
import { Avatar } from "./Avatar";
import { DetailSheet, type DetailData } from "./DetailSheet";

interface FlatItem extends ScriptMessage {
  /** 场景第一条消息前显示的分隔标题 */
  sceneTitle?: string;
}

const FLAT: FlatItem[] = SCENES.flatMap((scene) =>
  scene.messages.map((m, i) => (i === 0 ? { ...m, sceneTitle: scene.title } : { ...m })),
);

export const GROUP_TOTAL = FLAT.length;

const READ_KEY = "ziyue.group.read";

export function loadReadCount(): number {
  const n = Number(localStorage.getItem(READ_KEY) ?? "0");
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), FLAT.length) : 0;
}

function delayFor(item: FlatItem): number {
  if (item.from === "system") return 900;
  return Math.min(2600, 800 + item.text.length * 45);
}

export function GroupChat({
  onRead,
  onOpenProfile,
}: {
  onRead: (count: number) => void;
  onOpenProfile: (p: Person) => void;
}) {
  const [read, setRead] = useState(() => Math.max(loadReadCount(), 2));
  const [detail, setDetail] = useState<DetailData | null>(null);
  const [paused, setPaused] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => FLAT.slice(0, read), [read]);
  const next = read < FLAT.length ? FLAT[read] : null;

  useEffect(() => {
    localStorage.setItem(READ_KEY, String(read));
    onRead(read);
  }, [read, onRead]);

  useEffect(() => {
    if (!next || paused || detail) return;
    const t = setTimeout(() => setRead((r) => Math.min(r + 1, FLAT.length)), delayFor(next));
    return () => clearTimeout(t);
  }, [next, paused, detail]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: read <= 2 ? "auto" : "smooth" });
  }, [read]);

  return (
    <div className="chat-body">
      <div className="msg-scroll">
        {visible.map((item, i) => (
          <Message key={i} item={item} onOpen={setDetail} onOpenProfile={onOpenProfile} />
        ))}
        {next && !paused && (
          <div className="typing-row">
            {next.from !== "system" && <Avatar person={peopleById[next.from as PersonId]} size={34} />}
            <div className="typing-bubble">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="group-footer">
        {next ? (
          <>
            <button className="ghost-btn" onClick={() => setPaused((p) => !p)}>
              {paused ? "▶ 继续直播" : "⏸ 暂停"}
            </button>
            <span className="footer-hint">
              {read} / {FLAT.length} · 点气泡可看白话与注解
            </span>
            <button className="ghost-btn" onClick={() => setRead(FLAT.length)}>
              ⏩ 看完
            </button>
          </>
        ) : (
          <span className="footer-hint">已经追到最新一条 · 点任意气泡可看白话与注解</span>
        )}
      </div>

      {detail && <DetailSheet data={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}

function Message({
  item,
  onOpen,
  onOpenProfile,
}: {
  item: FlatItem;
  onOpen: (d: DetailData) => void;
  onOpenProfile: (p: Person) => void;
}) {
  const scene = item.sceneTitle && (
    <div className="scene-divider">
      <span>· {item.sceneTitle} ·</span>
    </div>
  );

  if (item.from === "system") {
    return (
      <>
        {scene}
        <div className="sys-msg">{item.text}</div>
      </>
    );
  }

  const person = peopleById[item.from as PersonId];
  const hasDetail = Boolean(item.translation || item.note);

  return (
    <>
      {scene}
      <div className="msg-row">
        <span className="avatar-btn" onClick={() => onOpenProfile(person)}>
          <Avatar person={person} size={38} />
        </span>
        <div className="msg-main">
          <div className="msg-name">{person.name}</div>
          <div
            className={`bubble${hasDetail ? " tappable" : ""}${item.from === "kongzi" ? " master" : ""}`}
            onClick={
              hasDetail
                ? () =>
                    onOpen({
                      text: item.text,
                      source: item.source,
                      translation: item.translation,
                      note: item.note,
                    })
                : undefined
            }
          >
            {item.text}
            {item.source && <div className="bubble-source">{item.source}</div>}
          </div>
        </div>
      </div>
    </>
  );
}
