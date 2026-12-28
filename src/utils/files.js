import id from "../i18n/id.js";
import Papa from "papaparse";
import { parseNames, seatCode, sectionTitle } from "./helpers.js";

export async function readRoster(file, t = id) {
  if (!/\.(csv|txt)$/i.test(file.name)) throw new Error(t.fileType);
  if (file.size > 2 * 1024 * 1024) throw new Error(t.fileSize);
  let text;
  try {
    text = (await file.text()).replace(/^\uFEFF/, "");
  } catch {
    throw new Error(t.readError);
  }
  if (/\.txt$/i.test(file.name)) return parseNames(text);
  const { data, errors } = Papa.parse(text, {
    skipEmptyLines: "greedy", delimitersToGuess: [",", ";", "\t"],
  });
  if (errors.some(error => error.type === "Quotes")) throw new Error(t.fileQuotes);
  const column = data[0]?.findIndex(cell => /^(nama( lengkap| peserta| anggota)?|name|full name|participant name)$/i.test(cell.trim())) ?? -1;
  return data.slice(column < 0 ? 0 : 1)
    .map(row => row[Math.max(column, 0)]?.replace(/[\r\n\t]+/g, " ").trim()).filter(Boolean);
}

export function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function csvText(rows) {
  return "\uFEFF" + Papa.unparse(rows, { escapeFormulae: /^[\s]*[=+\-@\t\r]/ });
}

export function resultCsv(result, t = id) {
  const { mode, groups, leaders } = result;
  if (mode === "numbers") return csvText([t.numberHeaders, ...groups[0].map((n, i) => [i + 1, Number(n)])]);
  if (mode === "seats") return csvText([t.seatHeaders, ...groups.flatMap((row, i) =>
    row.map((name, j) => [i + 1, seatCode(i, j), name || t.emptySeat]))]);
  const rows = [t.resultHeaders];
  groups.forEach((names, index) => {
    const title = sectionTitle(result, index, t);
    names.forEach((name, i) => rows.push([title, i + 1, name, leaders && !i ? t.leader : ""]));
  });
  return csvText(rows);
}

export function downloadResult(result, t = id) {
  download(new Blob([resultCsv(result, t)], { type: "text/csv;charset=utf-8" }), t.resultFile + ".csv");
}
