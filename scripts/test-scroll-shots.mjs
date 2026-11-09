import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\New folder\\ekka_site\\.edge_temp";

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9223",
  `--user-data-dir=${userDataDir}`,
  "--disable-gpu",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1500);

  try {
    const listRes = await fetch("http://localhost:9223/json/list");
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
      await send("Page.enable");
      await send("Emulation.setDeviceMetricsOverride", {
        width: 1440,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });

      console.log("Navigating to http://localhost:8080/?intro=0...");
      await send("Page.navigate", { url: "http://localhost:8080/?intro=0" });
      await wait(3500);

      // Scroll to Chapter 2 (approx 35% scroll)
      await send("Runtime.evaluate", {
        expression: "window.scrollTo(0, document.body.scrollHeight * 0.35);",
      });
      await wait(1500);

      const shot2 = await send("Page.captureScreenshot", { format: "png" });
      if (shot2 && shot2.data) {
        fs.writeFileSync("public/browser_chapter2.png", Buffer.from(shot2.data, "base64"));
        console.log("Saved Chapter 2 screenshot to public/browser_chapter2.png");
      }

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
