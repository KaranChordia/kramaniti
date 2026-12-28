import assert from "node:assert/strict";
import { test } from "node:test";
import {
  koshAppHref,
  koshHrefForHost,
  koshRoutePath,
  normalizeKoshTarget,
} from "../src/lib/kosh/href.ts";

test("kosh app hrefs stay on the current host path style", () => {
  assert.equal(koshRoutePath("/kosh"), "/");
  assert.equal(koshRoutePath("/kosh/collections/"), "/collections/");
  assert.equal(koshRoutePath("/collections/"), "/collections/");
  assert.equal(normalizeKoshTarget("/kosh/create/"), "/create/");
  assert.equal(koshAppHref("/kosh/", "/collections/"), "/kosh/collections/");
  assert.equal(koshAppHref("/kosh/", "/#catalogue"), "/kosh/#catalogue");
  assert.equal(koshAppHref("/", "/collections/"), "/collections/");
  assert.equal(koshAppHref("/research-synthesis-agent/", "/kosh/research-synthesis-agent.md"), "/research-synthesis-agent.md");
  assert.equal(koshHrefForHost("kosh.localhost:3000", "/assistant/"), "/assistant/");
  assert.equal(koshHrefForHost("localhost:3000", "/assistant/"), "/kosh/assistant/");
});
