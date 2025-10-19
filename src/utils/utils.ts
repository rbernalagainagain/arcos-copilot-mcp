import { spawn } from "child_process";

export function startExpressApp() {
  const expressProcess = spawn("tsx", ["src/arsos-api/app.ts"], {
    stdio: ["ignore", "pipe", "pipe"],
    env: {
      ...process.env,
      PORT: "3000",
      NODE_ENV: process.env.NODE_ENV || "development",
    },
  });

  expressProcess.stdout.on("data", (data) => {
    const message = data.toString().trim();
    console.error(`[Express stdout]: ${message}`);
  });

  expressProcess.stderr.on("data", (data) => {
    const message = data.toString().trim();
    console.error(`[Express stderr]: ${message}`);
  });

  expressProcess.on("exit", (code, signal) => {
    console.error(`[Express] child process exited with code ${code}`);
  });
}
