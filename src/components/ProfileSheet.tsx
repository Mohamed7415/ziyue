import type { Person } from "../data/people";
import { Avatar } from "./Avatar";

export function ProfileSheet({
  person,
  friend,
  onAddFriend,
  onMessage,
  onClose,
}: {
  person: Person;
  friend: boolean;
  onAddFriend: () => void;
  onMessage: () => void;
  onClose: () => void;
}) {
  return (
    <div className="sheet-mask" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="profile-head">
          <Avatar person={person} size={56} />
          <div>
            <div className="profile-name">
              {person.name}
              <span className="profile-tag">{person.tag}</span>
            </div>
            <div className="profile-fullname">{person.fullName}</div>
          </div>
        </div>
        <p className="profile-bio">{person.bio}</p>
        <div className="sheet-block">
          <span className="sheet-label">{person.id === "kongzi" ? "自评" : "夫子锐评"}</span>
          <p>
            「{person.remark.text}」—— {person.remark.source}
            <br />
            <span className="profile-remark-trans">{person.remark.translation}</span>
          </p>
        </div>
        <div className="profile-actions">
          {friend ? (
            <button className="primary-btn" onClick={onMessage}>
              发消息
            </button>
          ) : (
            <button className="primary-btn" onClick={onAddFriend}>
              加好友
            </button>
          )}
          <button className="sheet-close inline" onClick={onClose}>
            返回
          </button>
        </div>
      </div>
    </div>
  );
}
