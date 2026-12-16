/**
 * Self-check for lib/download-gate.ts. Run: npx tsx src/lib/download-gate.check.ts
 */
import assert from "node:assert/strict";
import { downloadNeedsPlan, isFreeTemplate } from "./download-gate";

// Premium downloads off: nothing needs a plan.
assert.equal(downloadNeedsPlan(false, "pdf", "modern"), false);
assert.equal(downloadNeedsPlan(false, "docx"), false);

// On: Classic PDF stays free (also when no template is given), the rest needs a plan.
assert.equal(downloadNeedsPlan(true, "pdf", "classic"), false);
assert.equal(downloadNeedsPlan(true, "pdf", null), false);
assert.equal(downloadNeedsPlan(true, "pdf", "modern"), true);
assert.equal(downloadNeedsPlan(true, "pdf", "minimal"), true);
assert.equal(downloadNeedsPlan(true, "pdf", "executive"), true);
assert.equal(downloadNeedsPlan(true, "docx"), true);

assert.equal(isFreeTemplate(undefined), true);
assert.equal(isFreeTemplate("executive"), false);

console.log("download-gate.check: ok");
