const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.join(__dirname, "..", "ui", "web");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const script = fs.readFileSync(path.join(root, "app.js"), "utf8");

test("shorts controls survive basic-mode status polling and mode changes", async () => {
  const nodes = new Map();
  for (const match of html.matchAll(/<[^>]+\bid="([^"]+)"[^>]*>/g)) {
    nodes.set(match[1], {
      hidden: /\bhidden\b/.test(match[0]),
      classList: { toggle() {} },
      setAttribute() {}, addEventListener() {},
    });
  }
  let status = { mode: "simple", plugin_ready: true, connected: true,
    shorts_mode: { state: "off", active: false } };
  let poll;
  const context = vm.createContext({
    document: {
      getElementById: id => nodes.get(id),
      querySelectorAll: () => [],
      querySelector: () => ({}),
      addEventListener() {},
    },
    window: { astra: { callBackend: async () => status } },
    setInterval: callback => { poll = callback; },
  });
  vm.runInContext(script, context);
  await poll();
  assert.equal(nodes.get("shorts-section").hidden, false);
  for (const mode of ["extension", "simple", "simple", undefined]) {
    status = { ...status, mode, shorts_mode: { state: "listening", active: true } };
    await poll();
    assert.equal(nodes.get("shorts-section").hidden, false);
    assert.equal(nodes.get("shorts-toggle").textContent, "Выключить");
    assert.equal(nodes.get("shorts-state").textContent, "Слушает короткие команды");
  }
  status = { ...status, shorts_mode: { state: "off", active: false } };
  await poll();
  assert.equal(nodes.get("shorts-section").hidden, false);
  assert.equal(nodes.get("shorts-toggle").textContent, "Включить");
});
