import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = `C:\\Work\\EKKA\\ekka\\.edge_temp_shots_${Date.now()}`;
const outputPath = process.argv[2] || "public/current_view.png";
const targetUrl = process.argv[3] || "http://localhost:8080/";
const viewportWidth = parseInt(process.argv[4] || "1440", 10);
const viewportHeight = parseInt(process.argv[5] || "900", 10);
const scrollY = parseInt(process.argv[6] || "0", 10);
const actionToRun = process.argv[7] || ""; // e.g. "toggle-theme", "open-mobile-menu"

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9229",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--enable-unsafe-webgpu",
  "--use-webgpu-adapter=default",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1800);

  try {
    let pages = null;
    for (let attempt = 0; attempt < 15; attempt++) {
      try {
        const listRes = await fetch("http://localhost:9229/json/list");
        pages = await listRes.json();
        if (pages && pages.length) break;
      } catch (e) {
        await wait(300);
      }
    }
    const page = pages && (pages.find((p) => p.type === "page") || pages[0]);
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

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.enable");
      await send("Emulation.setDeviceMetricsOverride", {
        width: viewportWidth,
        height: viewportHeight,
        deviceScaleFactor: 1,
        mobile: viewportWidth < 600,
      });

      console.log(`Navigating to ${targetUrl}...`);
      await send("Page.addScriptToEvaluateOnNewDocument", {
        source: `
          try {
            window.sessionStorage.setItem("ikka-intro-seen", "1");
            document.documentElement.dataset["ikkaIntroSeen"] = "true";
          } catch(e) {}
        `,
      });
      await send("Page.navigate", { url: targetUrl });
      await wait(1000);
      await send("Runtime.evaluate", {
        expression: `
          const skipBtn = document.querySelector('.ikka-intro__skip');
          if (skipBtn) skipBtn.click();
        `,
      });
      await wait(2500); // Give WebGL/WebGPU scene time to settle

      if (actionToRun === "toggle-theme") {
        await send("Runtime.evaluate", {
          expression: `
            const btn = document.querySelector('.theme-toggle');
            if (btn) btn.click();
          `,
        });
        await wait(600);
      } else if (actionToRun === "open-mobile-menu") {
        await send("Runtime.evaluate", {
          expression: `
            const btn = document.querySelector('.menu-toggle');
            if (btn) btn.click();
          `,
        });
        await wait(600);
      } else if (actionToRun === "pointer-tilt") {
        await send("Runtime.evaluate", {
          expression: `
            const target = document.querySelector('.cursor-default') || document.querySelector('[aria-hidden="true"]');
            if (target) {
              const rect = target.getBoundingClientRect();
              target.dispatchEvent(new PointerEvent('pointermove', {
                clientX: rect.left + rect.width * 0.85,
                clientY: rect.top + rect.height * 0.25,
                pointerType: 'mouse',
                bubbles: true
              }));
            }
          `,
        });
        await wait(500);
      }

      if (scrollY > 0) {
        await send("Runtime.evaluate", {
          expression: `window.scrollTo(0, ${scrollY});`,
        });
        await wait(600);
      }

      const metrics = await send("Runtime.evaluate", {
        expression: `
          (() => {
            const h1 = document.querySelector('h1');
            if (!h1) return null;
            const spans = Array.from(h1.querySelectorAll('span')).map(s => ({
              text: s.innerText,
              top: s.offsetTop,
              width: s.offsetWidth,
              display: window.getComputedStyle(s).display
            }));
            const brs = Array.from(h1.querySelectorAll('br')).map(b => ({
              display: window.getComputedStyle(b).display
            }));
            return {
              h1Width: h1.offsetWidth,
              parentWidth: h1.parentElement.offsetWidth,
              spans,
              brs
            };
          })()
        `,
        returnByValue: true,
      });
      console.log("H1 METRICS:", JSON.stringify(metrics?.result?.value, null, 2));

      const shot = await send("Page.captureScreenshot", { format: "png" });
      if (shot && shot.data) {
        fs.writeFileSync(outputPath, Buffer.from(shot.data, "base64"));
        console.log(`Successfully saved screenshot to ${outputPath} (${shot.data.length} bytes)`);
      } else {
        console.error("Failed to capture screenshot data");
      }

      ws.close();
      edge.kill();
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
      process.exit(0);
    };
  } catch (err) {
    console.error("Error connecting to Edge CDP:", err);
    edge.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    process.exit(1);
  }
}

run();
