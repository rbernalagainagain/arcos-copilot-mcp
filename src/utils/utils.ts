import { spawn, type ChildProcess } from "child_process";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// @ts-ignore
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, "../..");

let expressProcess: ChildProcess | null = null;

export function startExpressApp() {
  const appPath = join(projectRoot, "src/arsos-api/app.ts");
  const tsxPath = join(projectRoot, "node_modules/.bin/tsx");

  expressProcess = spawn(tsxPath, [appPath], {
    stdio: ["ignore", "pipe", "pipe"],
    cwd: projectRoot,
    env: {
      ...process.env,
      PORT: "3000",
      NODE_ENV: process.env.NODE_ENV || "development",
    },
  });

  expressProcess.stdout?.on("data", (data) => {
    const message = data.toString().trim();
    console.error(`[Express stdout]: ${message}`);
  });

  expressProcess.stderr?.on("data", (data) => {
    const message = data.toString().trim();
    console.error(`[Express stderr]: ${message}`);
  });

  expressProcess.on("exit", (code, signal) => {
    if (code !== 0) {
      console.error(
        `[Express] child process exited with code ${code}, signal ${signal}`,
      );
    }
    expressProcess = null;
  });

  expressProcess.on("error", (error) => {
    console.error(`[Express] Failed to start:`, error);
  });
}

export function stopExpressApp() {
  if (expressProcess) {
    console.error("[Express] Stopping express server...");
    expressProcess.kill();
    expressProcess = null;
  }
}
