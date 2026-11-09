import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\ekka\\.edge_founder_shots";

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9230",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1800);

  try {
    const listRes = await fetch("http://localhost:9230/json/list");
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

      const capture = async (filename, width, height, scrollY = 0, setupFn = null) => {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height,
          deviceScaleFactor: 1,
          mobile: width < 600,
        });

        await send("Page.navigate", { url: "http://localhost:8080/" });
        await wait(800);

        // Dismiss intro immediately
        await send("Runtime.evaluate", {
          expression: `
            (() => {
              const skip = document.querySelector('.ikka-intro__skip');
              if (skip) skip.click();
              window.sessionStorage.setItem('ikka-intro-seen', '1');
              document.documentElement.dataset['ikkaIntroSeen'] = 'true';
            })()
          `,
        });
        await wait(600);

        if (setupFn) {
          await send("Runtime.evaluate", { expression: setupFn });
          await wait(500);
        }

        if (scrollY > 0) {
          await send("Runtime.evaluate", {
            expression: `window.scrollTo({ top: ${scrollY}, behavior: 'instant' });`,
          });
          await wait(400);
        }

        const shot = await send("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(filename, Buffer.from(shot.data, "base64"));
        console.log(`Saved screenshot: ${filename}`);
      };

      // 1. Desktop Hero
      await capture("public/founder-desktop-hero.png", 1440, 900, 0);

      // 2. Desktop Selected Work & Capabilities
      await capture("public/founder-desktop-work.png", 1440, 900, 850);

      // 3. Desktop Process & FAQ (click second FAQ item to demonstrate expansion)
      await capture(
        "public/founder-desktop-faq.png",
        1440,
        900,
        2200,
        `
        (() => {
          const buttons = document.querySelectorAll('.faq-accordion__trigger');
          if (buttons && buttons.length > 1) {
            buttons[1].click();
          }
        })()
        `,
      );

      // 4. Desktop Contact & Footer
      await capture("public/founder-desktop-contact.png", 1440, 900, 3600);

      // 5. Mobile Hero
      await capture("public/founder-mobile-hero.png", 390, 844, 0);

      // 6. Mobile Work & Process
      await capture("public/founder-mobile-work.png", 390, 844, 750);

      // 7. Light theme desktop
      await capture(
        "public/founder-desktop-light.png",
        1440,
        900,
        0,
        `
        (() => {
          const btn = document.querySelector('.theme-toggle');
          if (btn) btn.click();
        })()
        `,
      );

      edge.kill();
      process.exit(0);
    };
  } catch (err) {
    console.error(err);
    edge.kill();
    process.exit(1);
  }
}

run();
