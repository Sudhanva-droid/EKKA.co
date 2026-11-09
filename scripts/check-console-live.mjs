import { spawn } from "node:child_process";

const edge = spawn("C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", [
  "--headless=new",
  "--remote-debugging-port=9252",
  "--no-first-run",
  "http://localhost:8080/?nointro=1"
]);

setTimeout(async () => {
  try {
    const list = await (await fetch("http://localhost:9252/json/list")).json();
    const page = list.find(p => p.type === "page");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({ id: 1, method: "Console.enable" }));
      ws.send(JSON.stringify({ id: 2, method: "Runtime.enable" }));
      ws.send(JSON.stringify({ id: 3, method: "Runtime.evaluate", params: { expression: "document.querySelector('.ikka-site')?.className" } }));
      ws.send(JSON.stringify({ id: 4, method: "Runtime.evaluate", params: { expression: "document.documentElement.innerHTML.length" } }));
    };
    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data);
      if (d.method === "Console.messageAdded") console.log("Console message:", d.params.message.text);
      if (d.method === "Runtime.exceptionThrown") console.log("Uncaught Exception:", d.params.exceptionDetails.text, d.params.exceptionDetails.exception?.description);
      if (d.id === 3) console.log("Site className:", d.result.result.value);
      if (d.id === 4) {
        console.log("HTML length:", d.result.result.value);
        ws.close();
        edge.kill();
        process.exit(0);
      }
    };
  } catch(e) {
    console.error(e);
    edge.kill();
    process.exit(1);
  }
}, 3000);

