import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { createJiti } from "jiti";

const require = createRequire(import.meta.url);
const jiti = createJiti(import.meta.url, { tsconfigPaths: true });
const { GET, dynamic } = await jiti.import("./manifest.webmanifest/route.ts");
const { APP_NAME } = await jiti.import("@/lib/app-identity");

test("manifest route reads the app name at runtime without changing other metadata", async () => {
  const original = process.env.PI_WEB_APP_NAME;
  const getManifest = async () => {
    const response = GET();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/manifest+json");
    return response.json();
  };

  try {
    assert.equal(dynamic, "force-dynamic");
    delete process.env.PI_WEB_APP_NAME;
    const defaults = await getManifest();
    assert.equal(defaults.name, APP_NAME);
    assert.equal(defaults.short_name, APP_NAME);
    assert.equal(APP_NAME, require("../package.json").name.split("/").pop());

    // Reuse the same imported function: the environment must not be captured
    // at module load time (or baked into a statically generated manifest).
    for (const [value, expected] of [
      ["", APP_NAME],
      [" \t\n ", APP_NAME],
      ["Work Pi", "Work Pi"],
      ["  工作 Pi 🚀 \n", "工作 Pi 🚀"],
      ["Another Pi", "Another Pi"],
    ]) {
      process.env.PI_WEB_APP_NAME = value;
      const expectedManifest = {
        ...defaults,
        name: expected,
        short_name: expected,
      };
      assert.deepEqual(await getManifest(), expectedManifest);
    }
  } finally {
    if (original === undefined) delete process.env.PI_WEB_APP_NAME;
    else process.env.PI_WEB_APP_NAME = original;
  }
});
