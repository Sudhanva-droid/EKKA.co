import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = `C:\\Work\\EKKA\\ekka\\.edge_check_hydrate_${Date.now()}`;

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9243",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--use-gl=angle",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1800);

  try {
    const listRes = await fetch("http://localhost:9243/json/list");
    const pages = await listRes.json();
    const page = pages.find((p) => p.type === "page") || pages[0];

    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let msgId = 1;
    const send = (method, params = {}) => {
      const id = msgId++;
      return new Promise((resolve) => {
        const handler = (evt) => {
          const data = JSON.parse(evt.data);
          if (data.id === id) {
            ws.removeEventListener("message", handler);
            resolve(data.result);
          }
        };
        ws.addEventListener("message", handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    ws.onmessage = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.method === "Runtime.consoleAPICalled") {
        console.log("[CONSOLE]", msg.params.type, msg.params.args.map((a) => a.value || a.description).join(" "));
      } else if (msg.method === "Runtime.exceptionThrown") {
        console.error("[EXCEPTION]", msg.params.exceptionDetails);
      }
    };

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.enable");
      await send("Network.enable");
      console.log("Navigating to http://localhost:8080/ ...");
      await send("Page.navigate", { url: "http://localhost:8080/" });
      await wait(4000);

      const res = await send("Runtime.evaluate", {
        expression: `
          (() => {
            const scripts = Array.from(document.querySelectorAll('script')).map(s => s.src || s.innerHTML.slice(0, 40));
            return {
              scriptsCount: scripts.length,
              scripts,
              hasReactRoot: !!document.querySelector('#root') || !!document.querySelector('body > *'),
              title: document.title
            };
          })()
        `,
        returnByValue: true
      });
      console.log("CLIENT SCRIPTS & HYDRATION:", res?.result?.value);

      ws.close();
      edge.kill();
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
      process.exit(0);
    };
  } catch (err) {
    console.error(err);
    edge.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    process.exit(1);
  }
}
run();
