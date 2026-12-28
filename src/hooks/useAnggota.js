import { useCallback, useState } from "react";
import { modes } from "../utils/helpers";

function readList(key, valid) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(value) && value.every(valid)) return { value };
  } catch {
    // Keep the in-memory tools available in browsers with storage disabled.
  }
  return { value: [], error: true };
}

function useLocalList(key, valid) {
  const [state, setState] = useState(() => readList(key, valid));
  const save = useCallback(value => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setState({ value });
    } catch {
      setState({ value, error: true });
    }
  }, [key]);
  return [state.value, save, state.error];
}

const isMember = entry => entry?.id != null && typeof entry.name === "string" && typeof entry.status === "boolean";
const isRoster = entry => typeof entry?.title === "string" && Array.isArray(entry.members) && entry.members.every(isMember);
const isResult = entry => Object.hasOwn(modes, entry?.mode) && Array.isArray(entry.groups) && entry.groups.length > 0
  && (entry.mode !== "tasks" || (Array.isArray(entry.tasks) && entry.tasks.length === entry.groups.length
    && entry.tasks.every(task => typeof task === "string") && Number.isInteger(entry.participantCount)))
  && entry.groups.every(group => Array.isArray(group) && group.every(name => typeof name === "string"));

export function useAnggota() {
  const [members, setMembers, memberError] = useLocalList("dataAnggota", isMember);
  const [rosters, setRosters, rosterError] = useLocalList("acakTim.lists", isRoster);
  const [history, setHistory, historyError] = useLocalList("acakTim.history", isResult);

  return {
    members, setMembers, rosters, setRosters, history, setHistory,
    storageError: memberError || rosterError || historyError,
  };
}
