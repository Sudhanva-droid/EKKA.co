import { spawn } from "node:child_process";
import fs from "node:fs";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const userDataDir = "C:\\Work\\EKKA\\New folder\\ekka_site\\.edge_temp_redesign";

const edge = spawn(edgePath, [
  "--headless=new",
  "--remote-debugging-port=9224",
  `--user-data-dir=${userDataDir}`,
  "--enable-webgl",
  "--no-first-run",
  "about:blank",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  await wait(1500);

  try {
    const listRes = await fetch("http://localhost:9224/json/list");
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

      // 1. Capture Resting Intro State
      console.log("Navigating to http://localhost:8080/?intro=1 (Resting intro)...");
      await send("Page.navigate", { url: "http://localhost:8080/?intro=1" });
      await wait(2200);

      const shotResting = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_resting_intro.png",
        Buffer.from(shotResting.data, "base64"),
      );
      console.log("Captured: public/redesign_resting_intro.png");

      // 2. Click "Take your place at the table" and capture the 2D loading animation
      console.log("Clicking 'Take your place at the table' to start 2D loading animation...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const cta = btns.find(b => b.textContent.includes('Take your place at the table'));
            if (cta) cta.click();
          })()
        `,
      });
      await wait(350);
      const shotLoading = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync("public/redesign_loading_pill.png", Buffer.from(shotLoading.data, "base64"));
      console.log("Captured: public/redesign_loading_pill.png");

      // Wait for 3D scene compile, arrival sequence, table reveal, and hand presentation
      console.log("Waiting for 3D scene transition and arrival sequence to complete...");
      for (let i = 0; i < 20; i++) {
        await wait(500);
        const res = await send("Runtime.evaluate", {
          expression: "document.querySelector('.ikka-site')?.getAttribute('data-intro-stage')",
        });
        if (res?.result?.value === "done") {
          console.log("Intro completed successfully, stage is done.");
          break;
        }
      }
      await wait(1800);

      // 3. Capture Single Hand Holding Card 1 (A ♠) with printed canvas text
      const shotCard1 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_hand_holding_card1.png",
        Buffer.from(shotCard1.data, "base64"),
      );
      console.log("Captured: public/redesign_hand_holding_card1.png");

      // 4. Capture Scroll Transition between Chapter 1 and Chapter 2 (~25% of scroll trigger)
      console.log("Scrolling to transition point (25% boundary between Chapter 1 and 2)...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const exp = document.querySelector('.card-table-experience');
            const total = exp ? (exp.offsetHeight - window.innerHeight) : 2700;
            window.scrollTo({ top: total * 0.25, behavior: 'instant' });
            window.dispatchEvent(new Event('scroll'));
          })()
        `,
      });
      await wait(1800);
      const shotTransition = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_transition_cards.png",
        Buffer.from(shotTransition.data, "base64"),
      );
      console.log("Captured: public/redesign_transition_cards.png");

      // 5. Capture Chapter 2 held state (Click '02 What we do')
      console.log("Clicking '02 What we do' pill button...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const btns = Array.from(document.querySelectorAll('nav[aria-label="Experience phases"] button'));
            if (btns[1]) btns[1].click();
          })()
        `,
      });
      await wait(2200);
      const shotCard2 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_hand_holding_card2.png",
        Buffer.from(shotCard2.data, "base64"),
      );
      console.log("Captured: public/redesign_hand_holding_card2.png");

      // 6. Capture Chapter 3 held state (Click '03 Our work')
      console.log("Clicking '03 Our work' pill button...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const btns = Array.from(document.querySelectorAll('nav[aria-label="Experience phases"] button'));
            if (btns[2]) btns[2].click();
          })()
        `,
      });
      await wait(2200);
      const shotCard3 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_hand_holding_card3.png",
        Buffer.from(shotCard3.data, "base64"),
      );
      console.log("Captured: public/redesign_hand_holding_card3.png");

      // 7. Capture Chapter 4 held state (Click '04 Contact us')
      console.log("Clicking '04 Contact us' pill button...");
      await send("Runtime.evaluate", {
        expression: `
          (() => {
            const btns = Array.from(document.querySelectorAll('nav[aria-label="Experience phases"] button'));
            if (btns[3]) btns[3].click();
          })()
        `,
      });
      await wait(2200);
      const shotCard4 = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(
        "public/redesign_hand_holding_card4.png",
        Buffer.from(shotCard4.data, "base64"),
      );
      console.log("Captured: public/redesign_hand_holding_card4.png");

      ws.close();
      edge.kill();
      process.exit(0);
    };
  } catch (err) {
    console.error("Error running screenshot capture:", err);
    edge.kill();
    process.exit(1);
  }
}

run();
