import { spawn } from "node:child_process";

const userDataDir = `C:\\Work\\EKKA\\ekka\\.edge_temp_check_${Date.now()}`;
const edge = spawn("C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", [
  "--headless=new",
  "--remote-debugging-port=9227",
  `--user-data-dir=${userDataDir}`,
  "--enable-unsafe-webgpu",
  "--use-webgpu-adapter=default",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let list = null;
for (let attempt = 0; attempt < 15; attempt++) {
  try {
    const listRes = await fetch("http://localhost:9227/json/list");
    list = await listRes.json();
    if (list && list.length) break;
  } catch (e) {
    await wait(300);
  }
}
if (!list || !list.length) {
  console.error("Failed to connect to Edge CDP");
  edge.kill();
  process.exit(1);
}
const ws = new WebSocket(list[0].webSocketDebuggerUrl);

ws.onopen = async () => {
  let id = 1;
  const send = (m, p = {}) =>
    new Promise((res) => {
      const i = id++;
      const h = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === i) {
          ws.removeEventListener("message", h);
          res(d.result);
        }
      };
      ws.addEventListener("message", h);
      ws.send(JSON.stringify({ id: i, method: m, params: p }));
    });

  ws.addEventListener("message", (evt) => {
    const data = JSON.parse(evt.data);
    if (data.method === "Runtime.consoleAPICalled") {
      console.log("EDGE CONSOLE:", data.params.type, data.params.args.map(a => a.value || a.description));
    }
    if (data.method === "Runtime.exceptionThrown") {
      console.error("EDGE EXCEPTION:", data.params.exceptionDetails);
    }
  });

  await send("Runtime.enable");

  await send("Page.enable");
  await send("Page.navigate", { url: "http://localhost:8080/" });
  await new Promise((r) => setTimeout(r, 2500));

  const res = await send("Runtime.evaluate", {
    expression: `
      (async () => {
        const errorOverlay = document.querySelector('vite-error-overlay');
        const root = document.getElementById('root');
        return {
          hasOverlay: !!errorOverlay,
          overlayText: errorOverlay ? errorOverlay.shadowRoot?.innerHTML?.slice(0, 500) : null,
          hasBg: !!document.querySelector('.grainient-fixed-bg'),
          bodySnippet: document.body.innerHTML.slice(0, 400)
        };
      })()
    `,
    awaitPromise: true,
    returnByValue: true,
  });

  console.log("RESULT:", JSON.stringify(res.result.value, null, 2));
  edge.kill();
  process.exit(0);
};
