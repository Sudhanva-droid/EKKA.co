import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\ekka\\.edge_temp_review";

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9235",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1800);

  try {
    const listRes = await fetch("http://localhost:9235/json/list");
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

    ws.onopen = async () => {
      await send("Runtime.enable");
      await send("Page.enable");

      // ── 1. Desktop Dark Hero (1440x900) ──
      console.log("Capturing 1: Desktop Dark Hero...");
      await send("Emulation.setDeviceMetricsOverride", {
        width: 1440,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });

      await send("Page.navigate", { url: "http://localhost:8080/" });

      // Dismiss intro immediately
      for (let i = 0; i < 20; i++) {
        await send("Runtime.evaluate", {
          expression: `
            (() => {
              const skip = document.querySelector('.ikka-intro__skip');
              if (skip) skip.click();
              const intro = document.querySelector('.ikka-intro');
              if (intro) intro.style.display = 'none';
              document.documentElement.dataset['ikkaTheme'] = 'dark';
              document.documentElement.classList.add('dark');
            })()
          `,
        });
        await wait(200);
      }
      await wait(2000);

      const shot1 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_desktop_hero_dark.png", Buffer.from(shot1.data, "base64"));
      console.log("Saved: public/review_desktop_hero_dark.png");

      // ── 1b. Test Carousel Interaction: Click Next to show Slide 2 (Dyu Art Cafe) ──
      console.log("Capturing 1b: Desktop Hero Slide 2 (after clicking Next)...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const nextBtn = document.querySelector('button[aria-label="Next featured project"]');
            if (nextBtn) nextBtn.click();
          })()
        `,
      });
      await wait(1500);
      const shot1b = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_desktop_hero_slide2_dark.png", Buffer.from(shot1b.data, "base64"));
      console.log("Saved: public/review_desktop_hero_slide2_dark.png");

      // Reset back to slide 1
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const prevBtn = document.querySelector('button[aria-label="Previous featured project"]');
            if (prevBtn) prevBtn.click();
          })()
        `,
      });
      await wait(500);

      // ── 2. Desktop Dark Selected Work (scroll to #selected-work) ──
      console.log("Capturing 2: Desktop Dark Selected-Work Carousel...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const el = document.getElementById('selected-work');
            if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
          })()
        `,
      });
      await wait(1000);

      const shot2 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_desktop_selected_work_dark.png", Buffer.from(shot2.data, "base64"));
      console.log("Saved: public/review_desktop_selected_work_dark.png");

      // ── 3. Desktop Light Hero ──
      console.log("Capturing 3: Desktop Light Hero...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            window.scrollTo(0, 0);
            document.documentElement.dataset['ikkaTheme'] = 'light';
            document.documentElement.classList.remove('dark');
            window.dispatchEvent(new CustomEvent('ikka:theme-change', { detail: { theme: 'light' } }));
          })()
        `,
      });
      await wait(1200);

      const shot3 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_desktop_hero_light.png", Buffer.from(shot3.data, "base64"));
      console.log("Saved: public/review_desktop_hero_light.png");

      // ── 4. Desktop Light Selected Work ──
      console.log("Capturing 4: Desktop Light Selected Work...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const el = document.getElementById('selected-work');
            if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
          })()
        `,
      });
      await wait(1000);

      const shot4 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_desktop_selected_work_light.png", Buffer.from(shot4.data, "base64"));
      console.log("Saved: public/review_desktop_selected_work_light.png");

      // ── 5. Mobile Dark Hero (390x844) ──
      console.log("Capturing 5: Mobile Dark Hero...");
      await send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            window.scrollTo(0, 0);
            document.documentElement.dataset['ikkaTheme'] = 'dark';
            document.documentElement.classList.add('dark');
            window.dispatchEvent(new CustomEvent('ikka:theme-change', { detail: { theme: 'dark' } }));
          })()
        `,
      });
      await wait(1500);

      const shot5 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_mobile_hero_dark.png", Buffer.from(shot5.data, "base64"));
      console.log("Saved: public/review_mobile_hero_dark.png");

      // ── 6. Mobile Dark Selected-Work ──
      console.log("Capturing 6: Mobile Dark Selected-Work...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const el = document.getElementById('selected-work');
            if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
          })()
        `,
      });
      await wait(1000);

      const shot6 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/review_mobile_selected_work_dark.png", Buffer.from(shot6.data, "base64"));
      console.log("Saved: public/review_mobile_selected_work_dark.png");

      console.log("All visual review captures completed successfully!");
      edge.kill();
      process.exit(0);
    };
  } catch (err) {
    console.error("Error during capture:", err);
    edge.kill();
    process.exit(1);
  }
}

run();

