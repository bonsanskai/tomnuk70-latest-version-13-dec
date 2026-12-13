import { test } from "node:test";
import assert from "node:assert/strict";
import { hopStatus, trailSteps, type Hop } from "./provenance.ts";
import type { CommercialDocument } from "./camdx/types.ts";

const doc = (status: CommercialDocument["status"]): CommercialDocument => ({
  id: "COMMERCIAL-DOCUMENT-0001", document_type: "INVOICE", document_ref: "INV-0001", supplier_id: "ORGANIZATION-0001",
  buyer_id: "ORGANIZATION-0002", issued_on: "2026-01-01", status, lines: [{ description: "x" }],
});

test("hop is verified only when every document is verified", () => {
  assert.equal(hopStatus([doc("VERIFIED"), doc("VERIFIED")]), "verified");
  assert.equal(hopStatus([doc("VERIFIED"), doc("DRAFT")]), "unverified");
});

test("one rejected or void document marks the hop rejected", () => {
  assert.equal(hopStatus([doc("VERIFIED"), doc("REJECTED")]), "rejected");
  assert.equal(hopStatus([doc("VOID")]), "rejected");
});

test("the trail reads maker, papers, importer, papers, shop, naming each company once", () => {
  const hop = (supplierId: string, buyerId: string): Hop =>
    ({ supplierId, buyerId, supplier: null, buyer: null, documents: [doc("VERIFIED")], status: "verified" });
  const steps = trailSteps([hop("MAKER", "IMPORTER"), hop("IMPORTER", "SHOP")], { manufacturer_id: "MAKER", importer_id: "IMPORTER" });
  assert.deepEqual(steps.map((s) => (s.kind === "party" ? `${s.role}:${s.id}` : `paper to ${s.buyerRole}`)),
    ["maker:MAKER", "paper to importer", "importer:IMPORTER", "paper to seller", "seller:SHOP"]);
});
