// FridayFinds hand-in program (Node 22, standard library only).
// Copies this repo's app/ and screenshots/ beside this file into the
// output directory and writes dossier.json there with the vendored
// make.fun library. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output, so:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Every path is resolved from this file's own directory, never from the
// working directory, and the program writes nothing outside the output
// directory. Two runs write byte-identical output.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of handing in an empty site.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing beside main.ts — nothing to hand in");
}

mkdirSync(outDir, { recursive: true });
rmSync(join(outDir, "app"), { recursive: true, force: true });
rmSync(join(outDir, "screenshots"), { recursive: true, force: true });
rmSync(join(outDir, "dossier.json"), { force: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
