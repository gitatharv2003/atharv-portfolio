import { spawn } from "node:child_process";
import { once } from "node:events";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

export const root = fileURLToPath(new URL("../", import.meta.url));

export async function startPreview(port = 4174) {
  const origin = `http://127.0.0.1:${port}`;
  const processHandle = spawn(
    process.execPath,
    [
      resolve(root, "node_modules/vite/bin/vite.js"),
      "preview",
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
      "--strictPort",
    ],
    {
      cwd: root,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NO_COLOR: "1" },
    },
  );
  let output = "";
  let startupError;
  const capture = (data) => {
    output = (output + data.toString()).slice(-6000);
  };
  processHandle.stdout.on("data", capture);
  processHandle.stderr.on("data", capture);
  processHandle.on("error", (error) => {
    startupError = error;
  });

  async function stop() {
    if (processHandle.exitCode !== null || processHandle.signalCode !== null)
      return;
    const exited = once(processHandle, "exit").catch(() => {});
    processHandle.kill();
    await Promise.race([exited, delay(2000)]);
    if (processHandle.exitCode === null && processHandle.signalCode === null) {
      processHandle.kill("SIGKILL");
      await Promise.race([exited, delay(2000)]);
    }
  }

  try {
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      if (startupError) throw startupError;
      if (processHandle.exitCode !== null)
        throw new Error(`Preview failed: ${output}`);
      // Require our process's readiness log, so an occupied port cannot pass.
      if (output.includes(origin)) {
        try {
          if ((await fetch(origin, { signal: AbortSignal.timeout(800) })).ok)
            return { origin, stop };
        } catch {
          /* Server is still starting. */
        }
      }
      await delay(100);
    }
    throw new Error(`Preview timed out: ${output}`);
  } catch (error) {
    await stop();
    throw error;
  }
}
