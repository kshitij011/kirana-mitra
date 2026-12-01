import { spawn } from "node:child_process";

const children = ["server", "client"].map((name) => spawn("npm", ["run", "dev", "--prefix", name], {
  stdio: "inherit",
  shell: true,
}));

function stop() {
  for (const child of children) child.kill();
  process.exit(0);
}

process.on("SIGINT", stop);
process.on("SIGTERM", stop);
