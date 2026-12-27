import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { render } from "./dist-ssr/prerender.js";

const file = "dist/index.html";
const html = readFileSync(file, "utf8").replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
writeFileSync(file, html);
rmSync("dist-ssr", { recursive: true, force: true });
