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

export const numberLimit = 1000;

export function numberError({ minimum, maximum, quantity, unique }) {
  if (!Number.isSafeInteger(minimum) || !Number.isSafeInteger(maximum) ||
      !Number.isSafeInteger(maximum - minimum + 1)) return "wholeNumbers";
  if (minimum > maximum) return "invalidRange";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > numberLimit) return "invalidQuantity";
  if (unique && quantity > maximum - minimum + 1) return "rangeTooSmall";
  return "";
}

function drawNumbers({ minimum, maximum, quantity, unique, sorted }) {
  // Partial Fisher–Yates. Store only swapped slots, even for a very large range.
  const moved = new Map();
  let available = maximum - minimum + 1;
  const numbers = Array.from({ length: quantity }, () => {
    const index = Math.floor(Math.random() * available);
    const selected = moved.get(index) ?? index;
    if (unique) {
      available--;
      moved.set(index, moved.get(available) ?? available);
    }
    return minimum + selected;
  });
  if (sorted) numbers.sort((a, b) => a - b);
  return numbers.map(String);
}

function assignTasks(pool, tasks) {
  const groups = tasks.map(() => []);
  const order = shuffleArray(tasks.map((_, i) => i));
  // When tasks outnumber people, everyone gets a turn before anyone gets another task.
  for (let i = 0; i < Math.max(pool.length, tasks.length); i++) {
    groups[order[i % tasks.length]].push(pool[i % pool.length]);
  }
  return groups;
}

export function makeResult(names, config, t = id) {
  const { mode, basis, amount, leaders, winners, reserves, columns, randomGaps } = config;
  const pool = mode === "numbers" ? [] : shuffleArray(names);
  const result = { id: uid(), date: Date.now(), mode, leaders: mode === "teams" && leaders };
  let groups;
  if (mode === "numbers") {
    const error = numberError(config);
    if (error) throw new Error(t[error]);
    groups = [drawNumbers(config)];
  } else if (mode === "prizes") {
    if (!Number.isInteger(winners) || !Number.isInteger(reserves) ||
        winners < 1 || reserves < 0 || winners + reserves > pool.length) throw new Error(t.prizeError);
    groups = [pool.slice(0, winners)];
    if (reserves) groups.push(pool.slice(winners, winners + reserves));
  } else if (mode === "tasks") {
    const tasks = parseNames(config.taskText);
    if (!tasks.length) throw new Error(t.missingTasks);
    if (!pool.length) throw new Error(t.missingOne);
    result.tasks = tasks;
    result.participantCount = pool.length;
    groups = assignTasks(pool, tasks);
  } else if (mode === "seats") {
    if (!pool.length) throw new Error(t.missingOne);
    if (!Number.isInteger(columns) || columns < 1 || columns > 12) throw new Error(t.invalidColumns);
    const empty = (columns - pool.length % columns) % columns;
    const seats = pool.concat(Array(empty).fill(""));
    const layout = randomGaps && empty ? shuffleArray(seats) : seats;
    groups = [];
    for (let i = 0; i < layout.length; i += columns) groups.push(layout.slice(i, i + columns));
  } else if (mode === "teams") {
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
  return { ...result, groups };
}

export function groupTitle(mode, index, size, t = id) {
  if (mode === "picker") return t.winners(size);
  if (mode === "order") return t.order;
  if (mode === "versus") return size === 1 ? t.bye : t.matchTitle(index + 1);
  return t.groupTitle(index + 1);
}

export function sectionTitle(result, index, t) {
  const { mode, groups, tasks } = result;
  if (mode === "seats") return t.seatRow(index + 1);
  if (mode === "tasks") return tasks[index];
  if (mode === "prizes") return index ? t.reserves : t.winners(groups[0].length);
  if (mode === "numbers") return t.modes.numbers;
  return groupTitle(mode, index, groups[index].length, t);
}

export const seatCode = (row, column) => (row + 1) + String.fromCharCode(65 + column);

export function resultSummary({ mode, groups, participantCount }, t) {
  if (mode === "numbers") return t.numberCount(groups[0].length);
  if (mode === "prizes") return t.prizeSummary(groups[0].length, groups[1]?.length || 0);
  if (mode === "picker") return t.selected(groups[0].length);
  return t.count(participantCount ?? groups.reduce((n, group) => n + group.filter(Boolean).length, 0));
}

export function resultText(result, t = id) {
  const { mode, groups, leaders } = result;
  if (mode === "numbers") return groups[0].join(", ");
  return groups.map((names, index) => [
    sectionTitle(result, index, t),
    ...names.map((name, i) => mode === "seats"
      ? seatCode(index, i) + " · " + (name || t.emptySeat)
      : (i + 1) + ". " + name + (leaders && !i ? " (" + t.leader + ")" : "")),
  ].join("\n")).join("\n\n");
}

export const dateLabel = (date, t = id) => new Date(date).toLocaleString(t.locale, {
  day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
});
