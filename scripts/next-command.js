const { spawn } = require("node:child_process");
const path = require("node:path");

if (process.platform === "darwin" && process.arch === "arm64") {
  process.env.NEXT_TEST_WASM_DIR = path.dirname(
    require.resolve("@next/swc-wasm-nodejs/package.json"),
  );
}

const nextCli = path.join(__dirname, "..", "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextCli, ...process.argv.slice(2)], {
  env: process.env,
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
