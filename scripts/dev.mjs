import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextCli = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url),
);
const server = spawn(
  process.execPath,
  [nextCli, "dev", "--webpack", "--hostname", "localhost"],
  {
    env: {
      ...process.env,
      AEROSUN_LOCAL_DASHBOARD_READ_ONLY: "true",
    },
    stdio: "inherit",
  },
);

server.on("error", (error) => {
  console.error("Could not start the Next.js development server.", error);
  process.exitCode = 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}

server.on("exit", (code, signal) => {
  process.exitCode =
    code ?? (signal === "SIGINT" ? 130 : signal === "SIGTERM" ? 143 : 1);
});
