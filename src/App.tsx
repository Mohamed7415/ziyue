import { useCallback, useState } from "react";
import { GROUP_TOTAL, GroupChat, loadReadCount } from "./components/GroupChat";
import { PrivateChat } from "./components/PrivateChat";
import { ProfileSheet } from "./components/ProfileSheet";
import { PEOPLE, peopleById, type Person, type PersonId } from "./data/people";
import { PERSONAS } from "./data/personas";
import { addFriend, isFriend, loadFriends } from "./lib/friends";
import { Avatar } from "./components/Avatar";

type View = "list" | "group" | "dm";

const KONGZI_TAGLINE = "遇事不决，来问夫子";

export default function App() {
  const [view, setView] = useState<View>("list");
  const [dmTarget, setDmTarget] = useState<PersonId>("kongzi");
  const [read, setRead] = useState(loadReadCount);
  const [friends, setFriends] = useState<PersonId[]>(loadFriends);
  const [profile, setProfile] = useState<Person | null>(null);
  const onRead = useCallback((n: number) => setRead(n), []);

  const unread = Math.max(GROUP_TOTAL - read, 0);
  const dmList: PersonId[] = ["kongzi", ...friends];

  function openDm(id: PersonId) {
    setDmTarget(id);
    setProfile(null);
    setView("dm");
  }

  function handleAddFriend(p: Person) {
    setFriends([...addFriend(p.id)]);
  }

  return (
    <div className="phone">
      {view === "list" && (
        <>
          <header className="titlebar">
            <span className="app-title">子曰</span>
            <span className="app-sub">遇事不决，翻翻夫子</span>
          </header>
          <div className="chat-list">
            <button className="chat-item" onClick={() => setView("group")}>
              <div className="group-avatar">
                <span style={{ background: peopleById.kongzi.color }}>孔</span>
                <span style={{ background: peopleById.zilu.color }}>由</span>
                <span style={{ background: peopleById.yanhui.color }}>回</span>
                <span style={{ background: peopleById.zigong.color }}>赐</span>
              </div>
              <div className="chat-item-main">
                <div className="chat-item-top">
                  <span className="chat-item-name">孔门三千（扩招中）</span>
                  <span className="chat-item-time">春秋</span>
                </div>
                <div className="chat-item-preview">
                  {unread > 0 ? "群里聊得正热闹，进来潜水" : "已看完全部记录，可随时重温"}
                </div>
              </div>
              {unread > 0 && <span className="badge">{unread}</span>}
            </button>

            {dmList.map((id) => {
              const p = peopleById[id];
              const tagline = id === "kongzi" ? KONGZI_TAGLINE : (PERSONAS[id]?.tagline ?? "");
              return (
                <button className="chat-item" key={id} onClick={() => openDm(id)}>
                  <span
                    className="avatar-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setProfile(p);
                    }}
                  >
                    <Avatar person={p} size={48} />
                  </span>
                  <div className="chat-item-main">
                    <div className="chat-item-top">
                      <span className="chat-item-name">{p.name}</span>
                      <span className="chat-item-time">在线</span>
                    </div>
                    <div className="chat-item-preview">{tagline}</div>
                  </div>
                </button>
              );
            })}

            <p className="list-note">
              群聊内容均出自《论语》原文；点头像看资料、加好友，加了好友就能私聊。
            </p>
          </div>
        </>
      )}

      {view === "group" && (
        <>
          <header className="titlebar chat-titlebar">
            <button className="back-btn" onClick={() => setView("list")}>
              ‹
            </button>
            <span className="app-title">孔门三千（扩招中）({PEOPLE.length})</span>
          </header>
          <GroupChat onRead={onRead} onOpenProfile={setProfile} />
        </>
      )}

      {view === "dm" && (
        <>
          <header className="titlebar chat-titlebar">
            <button className="back-btn" onClick={() => setView("list")}>
              ‹
            </button>
            <span
              className="app-title tappable-title"
              onClick={() => setProfile(peopleById[dmTarget])}
            >
              {peopleById[dmTarget].name}
            </span>
            <span className="online-dot" title="在线" />
          </header>
          <PrivateChat personId={dmTarget} onOpenProfile={setProfile} />
        </>
      )}

      {profile && (
        <ProfileSheet
          person={profile}
          friend={isFriend(profile.id)}
          onAddFriend={() => handleAddFriend(profile)}
          onMessage={() => openDm(profile.id)}
          onClose={() => setProfile(null)}
        />
      )}
    </div>
  );
}
