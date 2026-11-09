import { spawn } from "node:child_process";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\New folder\\ekka_site\\.edge_temp_logs";

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9226",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1500);
  try {
    const listRes = await fetch("http://localhost:9226/json/list");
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
      const data = JSON.parse(evt.data);
      if (data.method === "Runtime.consoleAPICalled") {
        console.log(
          "BROWSER CONSOLE:",
          data.params.type,
          data.params.args.map((a) => a.value || a.description),
        );
      }
      if (data.method === "Runtime.exceptionThrown") {
        console.error("BROWSER EXCEPTION:", data.params.exceptionDetails);
      }
    };

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.enable");
      await send("Page.navigate", { url: "http://localhost:8080/?intro=1" });
      await wait(3000);

      const html = await send("Runtime.evaluate", {
        expression: `
          JSON.stringify({
            url: window.location.href,
            introStage: document.querySelector('.ikka-site')?.getAttribute('data-intro-stage'),
            bodyText: document.body.innerText.slice(0, 300),
            hasIntro: !!document.querySelector('.ikka-intro'),
            hasCardTable: !!document.querySelector('.card-table-experience'),
            hasFallback: !!document.querySelector('.card-table-fallback')
          })
        `,
      });
      console.log("PAGE STATE:", html.result.value);

      ws.close();
      edge.kill();
      process.exit(0);
    };
  } catch (err) {
    console.error("Error:", err);
    edge.kill();
    process.exit(1);
  }
}

run();
