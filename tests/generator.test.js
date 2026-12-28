import test from "node:test";
import assert from "node:assert/strict";
import { groupCount, makeResult, parseNames, replaceActive, resultText, uniqueNames } from "../src/utils/helpers.js";
import { readRoster, csvText } from "../src/utils/files.js";

test("pasted names retain accents, spacing within names and duplicate people", () => {
  const names = parseNames("  Zoë Chen \r\n\nzoë   chen\t Putri \nNur Intan\rPutri ");
  assert.deepEqual(names, ["Zoë Chen", "zoë   chen", "Putri", "Nur Intan", "Putri"]);
  assert.deepEqual(uniqueNames(names), ["Zoë Chen", "Putri", "Nur Intan"]);
});

test("updating active names preserves legacy IDs, inactive people and original array", () => {
  const before = [
    { id: 1, name: "Andi", status: true },
    { id: 2, name: "Dina", status: false },
    { id: 3, name: "Dewi", status: true },
  ];
  const duplicated = replaceActive(before, ["Andi", "Andi", "Dewi"]);
  assert.equal(duplicated.length, 4);
  assert.notEqual(duplicated[1].id, before[0].id);
  assert.deepEqual(replaceActive(duplicated, ["Andi", "Dewi"]), [before[0], before[2], before[1]]);
  assert.deepEqual(replaceActive(before, []), [before[1]]);
  assert.equal(before.length, 3);
});

test("group count and maximum size preserve every entry with a difference of at most one", () => {
  for (const length of [2, 3, 7, 11, 24, 35, 100, 401]) {
    const names = Array.from({ length }, (_, i) => "Peserta " + (i % 31));
    const initial = [...names];
    for (const basis of ["groups", "size"]) {
      for (const amount of [1, 2, 4, 9, length, length + 2]) {
        const result = makeResult(names, { mode: "teams", basis, amount, leaders: true });
        const sizes = result.groups.map(group => group.length);
        assert.equal(sizes.length, basis === "groups" ? Math.min(amount, length) : Math.ceil(length / amount));
        assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
        assert.ok(Math.min(...sizes) > 0);
        if (basis === "size") assert.ok(Math.max(...sizes) <= amount);
        assert.equal(resultText(result).match(/\(Ketua\)/g).length, sizes.length);
        assert.deepEqual(result.groups.flat().sort(), [...initial].sort());
        assert.deepEqual(names, initial);
      }
    }
  }
});

test("invalid settings cannot allocate empty or fractional groups", () => {
  for (const amount of [0, -2, 2.5, NaN, Infinity, ""]) assert.equal(groupCount(5, "groups", amount), 0);
  assert.equal(groupCount(0, "size", 4), 0);
});

test("duels show the bye only for odd rosters and order returns a single ranked list", () => {
  for (const length of [2, 3, 7, 10]) {
    const names = Array.from({ length }, (_, i) => "P" + i);
    const result = makeResult(names, { mode: "versus", leaders: true });
    assert.equal(result.groups.filter(group => group.length === 1).length, length % 2);
    assert.equal(result.groups.filter(group => group.length === 2).length, Math.floor(length / 2));
    assert.equal(resultText(result).includes("Lolos tanpa lawan"), length % 2 === 1);
    assert.equal(result.leaders, false);
    assert.deepEqual(result.groups.flat().sort(), names);
    const order = makeResult(names, { mode: "order" });
    assert.equal(order.groups.length, 1);
    assert.deepEqual(order.groups[0].sort(), names);
  }
});

test("imports TXT, a plain list, quoted CSV, BOM and semicolon-separated columns", async () => {
  const read = (name, text) => readRoster({ name, text: async () => text });
  assert.deepEqual(await read("names.txt", "A\r\n B \n"), ["A", "B"]);
  assert.deepEqual(await read("names.csv", "A\nB"), ["A", "B"]);
  assert.deepEqual(await read("names.csv", 'No,Name\n1,"Putri, L."\n2,Mira'), ["Putri, L.", "Mira"]);
  assert.deepEqual(await read("names.CSV", "\uFEFFNo;Nama Lengkap;Kelas\n1;Fitri;7\n2;Bagus;8"), ["Fitri", "Bagus"]);
  await assert.rejects(read("names.xlsx", "bad"), /TXT/);
  await assert.rejects(read("names.csv", 'Nama\n"bad'), /kutip/);
  await assert.rejects(readRoster({ name: "names.csv", size: 3 * 1024 * 1024 }), /2 MB/);
});

test("CSV preserves commas and quotes, and treats names starting with formulas as text", () => {
  const csv = csvText([["Nama"], ["A, B"], ['Nama "C"'], ["=1+2"], [" +SUM(2)"]]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes('"A, B"'));
  assert.ok(csv.includes('"Nama ""C"""'));
  assert.ok(csv.includes("'=1+2"));
  assert.ok(csv.includes("' +SUM(2)"));
});
