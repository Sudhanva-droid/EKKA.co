import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = `C:\\Work\\EKKA\\ekka\\.edge_vis_review_${Date.now()}`;

try {
  fs.mkdirSync(userDataDir, { recursive: true });
} catch {}

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9250",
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
    const listRes = await fetch("http://localhost:9250/json/list");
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

      const targets = [
        { name: "public/review_home_dark_desktop.png", url: "http://localhost:8080/?nointro=1", w: 1440, h: 900, dark: true },
        { name: "public/review_home_light_desktop.png", url: "http://localhost:8080/?nointro=1", w: 1440, h: 900, dark: false },
        { name: "public/review_home_dark_mobile.png", url: "http://localhost:8080/?nointro=1", w: 390, h: 844, dark: true, mobile: true },
        { name: "public/review_home_scrolled.png", url: "http://localhost:8080/?nointro=1", w: 1440, h: 900, dark: true, scrollY: 1800 },
        { name: "public/review_work_desktop.png", url: "http://localhost:8080/work?nointro=1", w: 1440, h: 900, dark: true },
        { name: "public/review_services_desktop.png", url: "http://localhost:8080/services?nointro=1", w: 1440, h: 900, dark: true },
        { name: "public/review_contact_desktop.png", url: "http://localhost:8080/contact?nointro=1", w: 1440, h: 900, dark: true },
      ];

      for (const t of targets) {
        await send("Emulation.setDeviceMetricsOverride", {
          width: t.w,
          height: t.h,
          deviceScaleFactor: 1,
          mobile: !!t.mobile,
        });

        await send("Page.navigate", { url: t.url });
        await wait(2500);

        // Apply theme and ensure intro settled in browser context
        await send("Runtime.evaluate", {
          expression: `
            (() => {
              if (${t.dark}) {
                document.documentElement.classList.add('dark');
                document.documentElement.dataset.ikkaTheme = 'dark';
                try { localStorage.setItem('ikka-theme', 'dark'); } catch(e){}
              } else {
                document.documentElement.classList.remove('dark');
                document.documentElement.dataset.ikkaTheme = 'light';
                try { localStorage.setItem('ikka-theme', 'light'); } catch(e){}
              }
              try { sessionStorage.setItem('ikka-intro-seen', '1'); } catch(e){}
              document.documentElement.dataset.ikkaIntroSeen = 'true';
              const skip = document.querySelector('.ikka-intro__skip');
              if (skip) skip.click();
              if (${t.scrollY || 0} > 0) {
                window.scrollTo(0, ${t.scrollY});
                document.documentElement.scrollTop = ${t.scrollY};
                document.body.scrollTop = ${t.scrollY};
              }
            })()
          `
        });
        await wait(2200);

        const shot = await send("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(t.name, Buffer.from(shot.data, "base64"));
        console.log(`Captured: ${t.name}`);
      }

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

