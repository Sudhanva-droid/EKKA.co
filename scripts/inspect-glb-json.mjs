import fs from "node:fs";

const buf = fs.readFileSync(
  "c:/Work/EKKA/New folder/ekka_site/public/assets/models/libhand_right.glb",
);
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);

console.log("Nodes count:", gltf.nodes.length);
gltf.nodes.forEach((n, i) => {
  console.log(i, n.name, "children:", n.children, "rot:", n.rotation, "scale:", n.scale);
});
console.log("\nSkins:", JSON.stringify(gltf.skins, null, 2));
