import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import { saveRun, getRunHistory, getRunById } from "../src/runtime/runStore.js";

// Test 1: Store should not retain the original object reference
test("saveRun should protect stored data from original mutations", () => {
  const id = randomUUID();

  const run = {
    id,
    status: "completed",
    metadata: {
      toolCalls: 2,
    },
  };

  saveRun(run);

  run.metadata.toolCalls = 50;

  const storedRun = getRunById(id);

  assert.equal(storedRun.metadata.toolCalls, 2);
});

// Test 2: History should return a deep copy
test("getRunHistory should return a deep copy", () => {
  const id = randomUUID();

  saveRun({
    id,
    status: "completed",
    metadata: {
      toolCalls: 3,
    },
  });

  const history = getRunHistory();
  const run = history.find((item) => item.id === id);

  run.metadata.toolCalls = 99;

  const originalRun = getRunById(id);

  assert.equal(originalRun.metadata.toolCalls, 3);
});

// Test 3: getRunById should return a deep copy
test("getRunById should return a deep copy", () => {
  const id = randomUUID();

  saveRun({
    id,
    status: "completed",
    metadata: {
      toolCalls: 4,
    },
  });

  const run = getRunById(id);

  run.metadata.toolCalls = 100;

  assert.equal(getRunById(id).metadata.toolCalls, 4);
});

// Test 4: Unknown run ID should return undefined
test("getRunById should return undefined for unknown IDs", () => {
  const run = getRunById("unknown-run-id");

  assert.equal(run, undefined);
});
