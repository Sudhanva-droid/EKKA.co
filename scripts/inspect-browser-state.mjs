import { spawn } from "node:child_process";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\New folder\\ekka_site\\.edge_temp_vars";

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9227",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1500);
  try {
    const listRes = await fetch("http://localhost:9227/json/list");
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

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.navigate", { url: "http://localhost:8080/?intro=1" });
      await wait(3000);

      const res = await send("Runtime.evaluate", {
        expression: `
          (() => {
            const media = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let webgl = false;
            try {
              const c = document.createElement('canvas');
              webgl = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
            } catch(e) {}
            return JSON.stringify({
              mediaReduced: media,
              webgl,
              sessionSeen: window.sessionStorage.getItem('ikka-intro-seen'),
              datasetSeen: document.documentElement.dataset['ikkaIntroSeen'],
              datasetStage: document.querySelector('.ikka-site')?.getAttribute('data-intro-stage'),
              search: window.location.search,
              pathname: window.location.pathname
            });
          })()
        `,
      });
      console.log("INSPECTION:", res.result.value);

      ws.close();
      edge.kill();
      process.exit(0);
    };
  } catch (e) {
    console.error(e);
    edge.kill();
    process.exit(1);
  }
}

run();
