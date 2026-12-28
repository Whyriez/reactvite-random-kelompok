import id from "../i18n/id.js";

export const modes = id.modes;

export const sample = [
  "Aditya Putra", "Bella Wijaya", "Citra Lestari", "Dimas Saputra",
  "Eka Pratama", "Farah Nabila", "Galih Ramadhan", "Hana Kirana",
  "Indra Maulana", "Jessica Putri", "Kevin Santoso", "Laras Ayu",
];

export const uid = () => globalThis.crypto?.randomUUID?.() ?? Date.now() + "-" + Math.random();

export function parseNames(input) {
  return input.split(/[\r\n\t]+/).map(name => name.trim()).filter(Boolean);
}

export function uniqueNames(names) {
  const seen = new Set();
  return names.filter(name => {
    const key = name.normalize().toLocaleLowerCase("id").replace(/\s+/g, " ");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Only active entries appear in the generator. Preserve absent participants and existing IDs.
export function replaceActive(members, names) {
  const byName = new Map();
  // Pop matches in their original order, even after removing duplicate names.
  for (let index = members.length - 1; index >= 0; index--) {
    const member = members[index];
    if (!member.status) continue;
    if (!byName.has(member.name)) byName.set(member.name, []);
    byName.get(member.name).push(member);
  }
  const active = names.map(name => byName.get(name)?.pop() ?? { name, id: uid(), status: true });
  return active.concat(members.filter(member => !member.status));
}

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function groupCount(length, basis, amount) {
  if (!Number.isInteger(amount) || amount < 1 || !length) return 0;
  return basis === "groups" ? Math.min(length, amount) : Math.ceil(length / amount);
}

export function makeResult(names, { mode, basis, amount, leaders }, t = id) {
  const pool = shuffleArray(names);
  let groups;
  if (mode === "teams") {
    const count = groupCount(names.length, basis, amount);
    if (!count) throw new Error(t.invalidCount);
    groups = Array.from({ length: count }, () => []);
    pool.forEach((name, i) => groups[i % count].push(name));
  } else if (mode === "versus") {
    groups = [];
    for (let i = 0; i < pool.length; i += 2) groups.push(pool.slice(i, i + 2));
  } else {
    groups = [pool];
  }
  return { id: uid(), date: Date.now(), mode, leaders: mode === "teams" && leaders, groups };
}

export function groupTitle(mode, index, size, t = id) {
  if (mode === "picker") return t.winners(size);
  if (mode === "order") return t.order;
  if (mode === "versus") return size === 1 ? t.bye : t.matchTitle(index + 1);
  return t.groupTitle(index + 1);
}

export function resultText({ mode, groups, leaders }, t = id) {
  return groups.map((names, index) => [
    groupTitle(mode, index, names.length, t),
    ...names.map((name, i) => (i + 1) + ". " + name + (leaders && !i ? " (" + t.leader + ")" : "")),
  ].join("\n")).join("\n\n");
}

export const dateLabel = (date, t = id) => new Date(date).toLocaleString(t.locale, {
  day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
});
