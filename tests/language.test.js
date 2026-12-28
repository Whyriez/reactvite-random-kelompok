import test from "node:test";
import assert from "node:assert/strict";
import id from "../src/i18n/id.js";
import en from "../src/i18n/en.js";
import { groupTitle, resultText } from "../src/utils/helpers.js";
import { readRoster, resultCsv } from "../src/utils/files.js";

test("both languages provide all messages, modes, help and FAQ entries", () => {
  function compare(a, b, path) {
    assert.equal(typeof a, typeof b, path);
    if (typeof a === "object") {
      assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort(), path);
      for (const key of Object.keys(a)) compare(a[key], b[key], path + "." + key);
    } else if (typeof a === "string") {
      assert.ok(a.trim() && b.trim(), path);
    }
  }
  compare(id, en, "messages");
});

test("existing results retain names and order when copied or exported in another language", () => {
  const result = { mode: "teams", groups: [["Ketua", "Zoë Chen"], ["李"]], leaders: true };
  const before = structuredClone(result);
  assert.equal(resultText(result, en), "Team 1\n1. Ketua (Leader)\n2. Zoë Chen\n\nTeam 2\n1. 李 (Leader)");
  assert.match(resultCsv(result, en), /Section,Number,Name,Role\r\nTeam 1,1,Ketua,Leader/);
  assert.match(resultCsv(result, id), /Bagian,Nomor,Nama,Peran\r\nKelompok 1,1,Ketua,Ketua/);
  assert.equal(resultText(result), resultText(result, id));
  assert.deepEqual(result, before);
});

test("English counts and titles distinguish one, many and a bye", () => {
  assert.equal(groupTitle("picker", 0, 1, en), "Winner");
  assert.equal(groupTitle("picker", 0, 2, en), "Winners");
  assert.equal(id.winnerHeading(2), "Pemenang undian ke-2");
  assert.equal(en.winnerHeading(2), "Winner of draw #2");
  assert.equal(en.remaining(1), "1 participant remaining");
  assert.equal(en.remaining(2), "2 participants remaining");
  assert.equal(groupTitle("versus", 0, 1, en), "Bye");
  assert.equal(groupTitle("versus", 2, 2, en), "Match 3");
  assert.equal(groupTitle("order", 0, 3, en), "Order");
  assert.equal(en.summary(1, 1, 1), "1 team · 1 person per team");
  assert.equal(en.summary(3, 2, 3), "3 teams · 2–3 people per team");
});

test("CSV headers work across languages and errors follow the selected language", async () => {
  const file = header => ({ name: "list.csv", text: async () => "No," + header + "\n1,Indah" });
  assert.deepEqual(await readRoster(file("Nama"), en), ["Indah"]);
  assert.deepEqual(await readRoster(file("Participant Name"), id), ["Indah"]);
  await assert.rejects(readRoster({ name: "list.xls" }, en), /Choose a CSV or TXT file/);
  await assert.rejects(readRoster({ name: "list.xls" }, id), /Pilih file CSV atau TXT/);
});
