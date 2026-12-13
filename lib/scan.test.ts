import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPath, INVALID_QR_PATH, parseScan, scanDestination, shouldGiveUp } from "./scan.ts";

test("reads a Tomnuk70 link from any host", () => {
  assert.deepEqual(parseScan("http://localhost:3070/check?product=PROD-0002&batch=BATCH-0003"),
    { product: "PROD-0002", batch: "BATCH-0003" });
  assert.deepEqual(parseScan("https://tomnuk70.vercel.app/check?product=PROD-0003"), { product: "PROD-0003", batch: undefined });
});

test("reads a bare code with an optional batch", () => {
  assert.deepEqual(parseScan(" prod-0001 BATCH-0001 "), { product: "PROD-0001", batch: "BATCH-0001" });
  assert.deepEqual(parseScan("PROD-0004"), { product: "PROD-0004", batch: undefined });
});

test("rejects codes that are not product codes", () => {
  assert.equal(parseScan("https://example.com/menu"), null);
  assert.equal(parseScan("hello world"), null);
});

test("builds the check link", () => {
  assert.equal(checkPath({ product: "PROD-0002", batch: "BATCH-0003" }), "/check?product=PROD-0002&batch=BATCH-0003");
});

test("a product code leads to its check, even if no ministry has it on record", () => {
  assert.equal(scanDestination("PROD-0001 BATCH-0001"), "/check?product=PROD-0001&batch=BATCH-0001");
  assert.equal(scanDestination("FAKE-9999"), "/check?product=FAKE-9999");
});

test("no QR, or a QR that isn't a product code, leads to the can't-read screen", () => {
  assert.equal(scanDestination(null), INVALID_QR_PATH);
  assert.equal(scanDestination(""), INVALID_QR_PATH);
  assert.equal(scanDestination("00020101021229180014khqr@bank"), INVALID_QR_PATH);
});

test("the camera keeps trying at first, then gives up on a wrong QR or after a long wait", () => {
  assert.equal(shouldGiveUp({ foreignReads: 0, elapsedMs: 0 }), false);
  assert.equal(shouldGiveUp({ foreignReads: 1, elapsedMs: 300 }), false);
  assert.equal(shouldGiveUp({ foreignReads: 10, elapsedMs: 3_000 }), true);
  assert.equal(shouldGiveUp({ foreignReads: 0, elapsedMs: 60_000 }), true);
});
