"use strict";
const fs = require("fs");
for (const f of ["package-lock.json", "yarn.lock"]) {
  try {
    fs.unlinkSync(f);
  } catch {
    /* ignore */
  }
}
const ua = process.env.npm_config_user_agent || "";
if (!ua.includes("pnpm/")) {
  console.error("Use pnpm instead");
  process.exit(1);
}
