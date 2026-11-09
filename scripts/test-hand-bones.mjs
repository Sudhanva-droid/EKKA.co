import fs from "node:fs";
import * as THREE from "three";

// Inspect glb inverse bind matrices
const buf = fs.readFileSync("public/assets/models/libhand_right.glb");
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);

console.log("Nodes:");
gltf.nodes.forEach((n, i) => {
  if (n.name && (n.name.includes("finger") || n.name.includes("carpals"))) {
    console.log(i, n.name, "rot:", n.rotation, "trans:", n.translation);
  }
});
