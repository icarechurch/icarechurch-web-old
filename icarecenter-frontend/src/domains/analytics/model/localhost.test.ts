import assert from "node:assert/strict";
import { test } from "node:test";
import { isLocalhostHostname, shouldTrackHostname } from "./localhost.ts";

test("identifies localhost and loopback hostnames", () => {
  for (const hostname of [
    "localhost",
    "LOCALHOST",
    "localhost.",
    "app.localhost",
    "127.0.0.1",
    "127.0.1.2",
    "::1",
    "[::1]",
    "0:0:0:0:0:0:0:1",
    "::ffff:127.0.0.1",
    "0.0.0.0",
  ]) {
    assert.equal(
      isLocalhostHostname(hostname),
      true,
      `Expected ${hostname} to be treated as localhost`,
    );
    assert.equal(
      shouldTrackHostname(hostname),
      false,
      `Expected ${hostname} not to be tracked`,
    );
  }
});

test("allows public hostnames and avoids localhost substring false positives", () => {
  for (const hostname of [
    "icarecenter.org",
    "www.icarecenter.org",
    "localhost.example.com",
    "mylocalhost.com",
    "192.168.1.10",
  ]) {
    assert.equal(
      isLocalhostHostname(hostname),
      false,
      `Expected ${hostname} not to be treated as localhost`,
    );
    assert.equal(
      shouldTrackHostname(hostname),
      true,
      `Expected ${hostname} to be tracked`,
    );
  }

  assert.equal(shouldTrackHostname(""), false);
  assert.equal(shouldTrackHostname(undefined), false);
});
