import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\ekka\\.edge_temp_intro";

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9241",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1800);

  try {
    const listRes = await fetch("http://localhost:9241/json/list");
    const pages = await listRes.json();
    const page = pages.find((p) => p.type === "page") || pages[0];
    if (!page) {
      console.error("No Edge page found!");
      edge.kill();
      process.exit(1);
    }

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

    ws.addEventListener("message", (evt) => {
      const data = JSON.parse(evt.data);
      if (data.method === "Runtime.consoleAPICalled") {
        console.log("[Browser Console]", data.params.type, data.params.args.map((a) => a.value ?? a.description).join(" "));
      }
      if (data.method === "Runtime.exceptionThrown") {
        console.error("[Browser Exception]", data.params.exceptionDetails);
      }
    });

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.enable");

      await send("Emulation.setDeviceMetricsOverride", {
        width: 1440,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });

      console.log("Navigating to http://localhost:8080/ ...");
      await send("Page.navigate", { url: "http://localhost:8080/" });

      // Wait until React is mounted and page is ready
      console.log("Waiting for app mount...");
      for (let i = 0; i < 30; i++) {
        const check = await send("Runtime.evaluate", {
          expression: "!!document.querySelector('.ikka-site')",
          returnByValue: true,
        });
        if (check?.result?.value) break;
        await wait(200);
      }

      console.log("App mounted! Now triggering intro replay cleanly...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            window.sessionStorage.removeItem("ikka-intro-seen");
            delete document.documentElement.dataset["ikkaIntroSeen"];
            window.dispatchEvent(new CustomEvent("ikka:replay-intro"));
          })()
        `,
      });

      // Frame 1: Resting centered spade (50ms after trigger)
      await wait(60);
      let shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_intro_frame1_resting.png", Buffer.from(shot.data, "base64"));
      console.log("Saved: Frame 1 (resting)");

      // Frame 2: Mid-glide (350ms after trigger)
      await wait(300);
      shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_intro_frame2_midglide.png", Buffer.from(shot.data, "base64"));
      console.log("Saved: Frame 2 (mid-glide)");

      // Frame 3: Pill expanding and cross-fading (300ms later = 650ms)
      await wait(300);
      shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_intro_frame3_pill_expand.png", Buffer.from(shot.data, "base64"));
      console.log("Saved: Frame 3 (pill expand)");

      // Frame 4: Fully settled (500ms later = 1150ms)
      await wait(500);
      shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_intro_frame4_settled.png", Buffer.from(shot.data, "base64"));
      console.log("Saved: Frame 4 (settled)");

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
