import fs from "node:fs";

for (const lockfile of ["package-lock.json", "yarn.lock"]) {
  try {
    if (fs.existsSync(lockfile)) {
      fs.unlinkSync(lockfile);
    }
  } catch {}
}

const userAgent = process.env.npm_config_user_agent || "";
if (!userAgent.startsWith("pnpm/")) {
  console.error("Use pnpm instead");
  process.exit(1);
}
