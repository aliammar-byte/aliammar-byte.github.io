import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const script = await readFile(new URL("../script.js", import.meta.url), "utf8");

test("the document exposes one main landmark and a skip link", () => {
  assert.equal((html.match(/<main\b/g) ?? []).length, 1);
  assert.match(html, /class="skip-link" href="#main"/);
});

test("all primary navigation targets exist", () => {
  for (const target of ["about", "experience", "education", "work", "archive", "skills"]) {
    assert.match(html, new RegExp(`href="#${target}"`));
    assert.match(html, new RegExp(`id="${target}"`));
  }
  assert.match(html, /id="contact"/);
});

test("public project data remains complete", () => {
  assert.equal((script.match(/\{ name:/g) ?? []).length, 33);
});

test("legacy Pages links are removed", () => {
  assert.doesNotMatch(html, /https:\/\/pheonix666999\.github\.io/);
  assert.doesNotMatch(html, /pheonix666999@gmail\.com/);
  assert.doesNotMatch(script, /github\.com\/pheonix666999/);
});

test("verified proof metrics and current contact details are present", () => {
  for (const metric of ["2.5+", "6+", "340+"]) assert.match(html, new RegExp(metric.replace("+", "\\+")));
  assert.match(html, /3<\/strong><span>Client platforms delivered/);
  assert.match(html, /ali\.ammar\.dev\.tech@gmail\.com/);
});
