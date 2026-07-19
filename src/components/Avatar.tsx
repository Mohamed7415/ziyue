import type { Person } from "../data/people";

export function Avatar({ person, size = 40 }: { person: Person; size?: number }) {
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, background: person.color, fontSize: size * 0.48 }}
      title={person.fullName}
    >
      {person.char}
    </div>
  );
}
