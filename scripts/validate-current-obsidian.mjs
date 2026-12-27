import { strict as assert } from "node:assert";
import { access } from "node:fs/promises";
import { resolve } from "node:path";
import { read, root } from "./validation-utils.mjs";

const manifest = JSON.parse(await read("manifest.json"));
const source = await read("src/30-obsidian-adapter.css");
const content = await read("src/50-content.css");
const components = await read("src/60-components.css");
const versionDocs = await read("docs/VERIFICATION.md");
const fixtureNames = ["01-typography.md", "02-links-and-highlights.md", "03-lists-and-tasks.md", "04-callouts.md", "05-tables.md", "06-code-and-math.md", "07-properties.md", "08-images-and-embeds.md", "09-long-content.md", "10-utility-classes.md"];

assert.equal(manifest.minAppVersion, "1.13.7");
assert.ok(versionDocs.includes("Desktop: Obsidian 1.16.2 public"));
assert.ok(versionDocs.includes("Minimum: Obsidian 1.13.7"));
for (const fixture of fixtureNames) await access(resolve(root, "test/fixtures", fixture));
for (const required of ["--color-base-00", "--color-base-05", "--color-base-10", "--color-base-20", "--color-base-25", "--color-base-30", "--color-base-35", "--color-base-40", "--color-base-50", "--color-base-60", "--color-base-70", "--color-base-100", "--color-accent", "--color-accent-1", "--color-accent-2", "--text-on-accent", "--text-on-accent-inverted", "--caret-color", "--background-modifier-error", "--background-modifier-error-hover", "--background-modifier-success", "--background-modifier-message", "--background-modifier-form-field", "--interactive-normal", "--interactive-hover", "--interactive-accent", "--interactive-accent-hover", "--highlight-opacity", "--code-radius", "--code-padding-x", "--code-padding-y", "--code-inline-background", "--code-inline-border-color", "--code-inline-border-width", "--code-inline-radius", "--table-selection", "--input-border-width", "--input-border-width-focus", "--dropdown-background", "--dropdown-background-hover", "--notice-background", "--notice-color", "--notice-border", "--footnote-ref-background-hover"]) {
  assert.ok(source.includes(`${required}:`), `Current Obsidian adapter is missing ${required}.`);
}
// Variables Obsidian does not read in 1.13.7 or 1.16.2.
for (const ignored of ["--canvas-card-background", "--canvas-card-border-color", "--graph-node-color", "--metadata-row-height", "--metadata-label-text-color-hover", "--setting-group-heading-border-color", "--table-cell-padding", "--table-row-background-selected"]) {
  assert.ok(!source.includes(`${ignored}:`), `Obsidian does not read ${ignored}.`);
}

// Rules that previously overrode Obsidian's own component styling.
const rules = [...components.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({ selector, body }));
assert.ok(!components.includes('[role="textbox"]:focus-visible'), "Outlining role=textbox draws a box around the note editor.");
for (const { selector, body } of rules) {
  if (/input\[type="text"\]/.test(selector)) assert.ok(!/(?:^|[;\s])(?:border|background)\s*:/.test(body), "Generic text input rules must not set border or background, because property names are text inputs.");
  if (/\.dropdown\b/.test(selector)) assert.ok(!/(?:^|[;\s])background\s*:/.test(body), "The background shorthand tiles the dropdown arrow.");
}
assert.ok(content.includes("var(--highlight-background,"), "Highlights must use --highlight-background so colored highlights keep their color.");
console.log("Current Obsidian contract and fixture validation passed.");
