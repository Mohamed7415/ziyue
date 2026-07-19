import type { PersonId } from "../data/people";

const KEY = "ziyue.friends.v1";

/** 夫子始终在会话列表，不占好友位 */
export function loadFriends(): PersonId[] {
  try {
    const arr = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(arr)) return arr as PersonId[];
  } catch {
    /* 损坏则重置 */
  }
  return [];
}

export function addFriend(id: PersonId): PersonId[] {
  const list = loadFriends();
  if (!list.includes(id) && id !== "kongzi") {
    list.push(id);
    localStorage.setItem(KEY, JSON.stringify(list));
  }
  return list;
}

export function isFriend(id: PersonId): boolean {
  return id === "kongzi" || loadFriends().includes(id);
}
