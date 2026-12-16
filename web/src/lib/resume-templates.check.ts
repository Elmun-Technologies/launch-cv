import assert from "node:assert/strict";
import { ACCENT_COLORS, TEMPLATE_ABOUT, TEMPLATE_SPECS, TEMPLATE_STYLES, parseAccent, parseTemplate, resolveTemplate, sectionOrder, tint } from "./resume-templates";

// Every template has a spec and marketing copy.
for (const t of TEMPLATE_STYLES) {
  assert.ok(TEMPLATE_SPECS[t], t);
  assert.ok(TEMPLATE_ABOUT[t]?.bestFor, t);
}
assert.equal(new Set(TEMPLATE_STYLES).size, TEMPLATE_STYLES.length);

assert.equal(parseTemplate("harvard"), "harvard");
assert.equal(parseTemplate("two-column"), "classic");
assert.equal(parseAccent("teal"), "teal");
assert.equal(parseAccent("#ff0000"), null);

// Accent applies only to colorable templates.
assert.equal(resolveTemplate("bold", "burgundy").accent, "#8B1E3F");
assert.equal(resolveTemplate("classic", "burgundy").accent, "#111111");
assert.equal(resolveTemplate("modern", "nope").accent, "#1D4ED8");
assert.equal(resolveTemplate("timeline", "navy").rule, tint("#1F3A5F", 0.7));
assert.equal(resolveTemplate("minimal").rule, null);

assert.equal(tint("#000000", 0.5), "#808080");
assert.equal(tint("#1D4ED8", 0), "#1D4ED8");
assert.equal(ACCENT_COLORS.length, new Set(ACCENT_COLORS.map((a) => a.key)).size);

assert.deepEqual(sectionOrder(TEMPLATE_SPECS.harvard).slice(0, 3), ["summary", "education", "experience"]);
assert.deepEqual(sectionOrder(TEMPLATE_SPECS.classic).slice(0, 3), ["summary", "experience", "education"]);

console.log("resume-templates.check: ok");
