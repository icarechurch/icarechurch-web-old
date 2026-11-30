import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { test } from "node:test";

const isProduction = process.argv.includes("--production");
const WELCOME_PATTERN = /Welcome to/;
const CHURCH_NAME_PATTERN = /I Care Center - The Refuge Church/;

function startNextServer(port) {
  const commandArgs = isProduction
    ? ["start", "--hostname", "127.0.0.1", "--port", String(port)]
    : ["dev", "--hostname", "127.0.0.1", "--port", String(port)];

  const environment = {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL:
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://ci.invalid",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "ci-placeholder-key",
  };

  if (process.platform === "win32") {
    const command = ["next.cmd", ...commandArgs].join(" ");
    return spawn(
      process.env.ComSpec ?? "cmd.exe",
      ["/d", "/s", "/c", command],
      {
        env: environment,
        stdio: "ignore",
      }
    );
  }

  return spawn("next", commandArgs, {
    env: environment,
    stdio: "ignore",
  });
}

function stopNextServer(server) {
  if (!server.pid) {
    return;
  }

  if (process.platform === "win32") {
    try {
      execFileSync("taskkill", ["/PID", String(server.pid), "/T", "/F"], {
        stdio: "ignore",
      });
    } catch {
      // The wrapper may already be gone after its child process exits.
    }
    return;
  }

  if (!server.killed) {
    server.kill();
  }
}

test("Next serves the page through SSR", async () => {
  const port = 31_000 + Math.floor(Math.random() * 1000);
  const server = startNextServer(port);
  let response;
  let lastError;

  server.once("error", (error) => {
    lastError = error;
  });

  try {
    for (let attempt = 0; attempt < 60; attempt += 1) {
      try {
        response = await fetch(`http://127.0.0.1:${port}/`);
        if (response.ok) {
          break;
        }
      } catch (error) {
        lastError = error;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    assert.ok(
      response?.ok,
      `Next SSR server did not become ready: ${lastError ?? "unknown error"}`
    );

    const body = await response.text();
    assert.match(body, WELCOME_PATTERN);
    assert.match(body, CHURCH_NAME_PATTERN);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.equal(
      response.headers.get("referrer-policy"),
      "strict-origin-when-cross-origin"
    );
    assert.equal(
      response.headers.get("permissions-policy"),
      "camera=(), geolocation=(), microphone=()"
    );
  } finally {
    stopNextServer(server);
  }
});
