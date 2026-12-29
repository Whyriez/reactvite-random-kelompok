import test from "node:test";
import assert from "node:assert/strict";
import en from "../src/i18n/en.js";
import id from "../src/i18n/id.js";
import { makeResult, numberError, resultSummary, resultText } from "../src/utils/helpers.js";
import { resultCsv } from "../src/utils/files.js";

const names = ["Ada", "Bima", "Citra", "Dian", "Eka"];

test("prize draws select disjoint winners and alternates and respect roster size", () => {
  const draw = (winners, reserves) => makeResult(names, { mode: "prizes", winners, reserves });
  const result = draw(3, 2);
  assert.deepEqual(result.groups.map(group => group.length), [3, 2]);
  assert.deepEqual(result.groups.flat().sort(), names);
  assert.equal(resultSummary(result, en), "3 winners · 2 alternates");
  assert.match(resultCsv(result, en), /Alternates,1,/);
  assert.match(resultText(result, id), /\nCadangan\n1\. /);
  assert.equal(draw(1, 0).groups.length, 1);
  for (const args of [[1, 5], [6, 0], [1.5, 0], [0, 0], [2, -1]]) {
    assert.throws(() => draw(...args), { message: id.prizeError });
  }
});

test("task headings keep input order and language, with balanced team sizes", () => {
  const result = makeResult(names, { mode: "tasks", taskText: "\t Foto \r\n\nPiket\n " });
  assert.deepEqual(result.tasks, ["Foto", "Piket"]);
  assert.deepEqual(result.groups.map(group => group.length).sort(), [2, 3]);
  assert.deepEqual(result.groups.flat().sort(), names);
  assert.ok(resultText(result, en).startsWith("Foto\n1. "));
  assert.match(resultCsv(result, id), /Piket,2,/);
  assert.throws(() => makeResult(names, { mode: "tasks", taskText: " \n" }), { message: id.missingTasks });
});

test("every task is staffed even when tasks outnumber participants", () => {
  const team = names.slice(0, 2);
  const result = makeResult(team, { mode: "tasks", taskText: "A\nB\nC\nD\nE" });
  assert.equal(result.groups.length, 5);
  assert.ok(result.groups.every(group => group.length === 1));
  const counts = team.map(name => result.groups.flat().filter(person => name === person).length);
  assert.deepEqual(counts.sort(), [2, 3]);
  assert.equal(resultSummary(result, en), "2 participants");
});

test("seating keeps every participant, labels empty seats and exports row coordinates", () => {
  for (const columns of [1, 3, 5, 12]) {
    for (const randomGaps of [false, true]) {
      const result = makeResult(names, { mode: "seats", columns, randomGaps });
      assert.equal(result.groups.length, Math.ceil(names.length / columns));
      assert.ok(result.groups.every(row => row.length === columns));
      assert.deepEqual(result.groups.flat().filter(Boolean).sort(), names);
      assert.equal(resultSummary(result, id), "5 peserta");
      if (columns === 3 && !randomGaps) {
        assert.ok(resultText(result, en).endsWith("2C · Empty"));
        assert.ok(resultCsv(result, id).endsWith("2,2C,Kosong"));
      }
    }
  }
  for (const columns of [0, 1.5, 13]) assert.throws(() => makeResult(names, { mode: "seats", columns }));
});

const range = { mode: "numbers", minimum: -2, maximum: 2, quantity: 5, unique: true, sorted: true };

test("numbers include endpoints, allow repeats and sort numerically without a roster", () => {
  const result = makeResult([], range);
  assert.equal(resultText(result), "-2, -1, 0, 1, 2");
  assert.ok(resultCsv(result, en).startsWith("\uFEFFOrder,Number\r\n1,-2\r\n2,-1"));
  const repeated = makeResult(names, { ...range, minimum: 2, unique: false });
  assert.deepEqual(repeated.groups, [["2", "2", "2", "2", "2"]]);
  const wide = makeResult([], { ...range, maximum: 10 ** 12, quantity: 1000 });
  const values = wide.groups[0].map(Number);
  assert.equal(new Set(values).size, 1000);
  assert.ok(values.every((n, i) => n >= -2 && n <= 10 ** 12 && (!i || n > values[i - 1])));
});

test("number settings reject invalid and impossible draws before allocating results", () => {
  for (const [params, key] of [
    [{ minimum: 3 }, "invalidRange"], [{ maximum: 1 }, "rangeTooSmall"],
    [{ minimum: "" }, "wholeNumbers"], [{ maximum: 2.5 }, "wholeNumbers"],
    [{ maximum: Number.MAX_SAFE_INTEGER }, "wholeNumbers"],
    [{ quantity: 0 }, "invalidQuantity"], [{ quantity: 1001 }, "invalidQuantity"],
  ]) {
    const config = { ...range, ...params };
    assert.equal(numberError(config), key);
    assert.throws(() => makeResult([], config, en), { message: en[key] });
  }
});
