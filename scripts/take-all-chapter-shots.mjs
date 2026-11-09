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
      await wait(4500);

      // Shot 1: Chapter 1 (Top / rest plateau)
      const shot1 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/libhand_chapter1.png", Buffer.from(shot1.data, "base64"));
      console.log("Captured Chapter 1: public/libhand_chapter1.png");

      // Shot 2: Chapter 2 (scroll ~35% of trigger distance)
      await send("Runtime.evaluate", {
        expression: "window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * 0.35);",
      });
      await wait(1800);
      const shot2 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/libhand_chapter2.png", Buffer.from(shot2.data, "base64"));
      console.log("Captured Chapter 2: public/libhand_chapter2.png");

      // Shot 3: Chapter 3 (scroll ~62% of trigger distance)
      await send("Runtime.evaluate", {
        expression: "window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * 0.62);",
      });
      await wait(1800);
      const shot3 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/libhand_chapter3.png", Buffer.from(shot3.data, "base64"));
      console.log("Captured Chapter 3: public/libhand_chapter3.png");

      // Shot 4: Chapter 4 (scroll ~88% of trigger distance)
      await send("Runtime.evaluate", {
        expression: "window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * 0.88);",
      });
      await wait(1800);
      const shot4 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/libhand_chapter4.png", Buffer.from(shot4.data, "base64"));
      console.log("Captured Chapter 4: public/libhand_chapter4.png");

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
