import { readFile } from "node:fs/promises";

const [html, css, script] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../styles.css", import.meta.url), "utf8"),
  readFile(new URL("../script.js", import.meta.url), "utf8"),
]);
const failures = [];

for (const id of ["main", "about", "experience", "education", "work", "archive", "skills", "contact"]) {
  if (!html.includes(`id="${id}"`)) failures.push(`Missing required section: ${id}`);
}
for (const asset of ["styles.css", "script.js"]) {
  if (!html.includes(asset)) failures.push(`Missing asset reference: ${asset}`);
}
if (!html.includes("https://aliammar-byte.github.io/")) failures.push("Canonical portfolio URL is missing");
if (html.includes("https://pheonix666999.github.io")) failures.push("Legacy Pages URL remains in index.html");
if (html.includes("pheonix666999@gmail.com")) failures.push("Legacy contact email remains in index.html");
for (const metric of ["2.5+", "6+", "340+"]) {
  if (!html.includes(metric)) failures.push(`Missing verified proof metric: ${metric}`);
}
if (!css.includes("@media (max-width: 720px)")) failures.push("Mobile breakpoint is missing");
if (!css.includes("prefers-reduced-motion")) failures.push("Reduced-motion support is missing");
if (!script.includes("renderProjects")) failures.push("Project renderer is missing");

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Portfolio validation passed.");
}
