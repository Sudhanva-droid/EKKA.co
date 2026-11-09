import fs from "node:fs";
import * as THREE from "three";

const buf = fs.readFileSync("public/assets/models/libhand_right.glb");
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);

// In gltf nodes, finger2joint2 is node 8, child of finger2joint1 (node 9)
// Let's inspect the local matrix of finger2joint2 when we rotate it around X, Y, Z
const rotQ = new THREE.Quaternion(...gltf.nodes[8].rotation);
const trans = new THREE.Vector3(...gltf.nodes[8].translation);
console.log("finger2joint2 rest rot:", rotQ);
console.log("finger2joint2 trans (bone direction):", trans);

// When we curl finger2joint2, we want its child (finger2joint3, node 7) to move in the palmar direction
const childTrans = new THREE.Vector3(...gltf.nodes[7].translation);
console.log("finger2joint3 relative trans:", childTrans);

// Let's test rotating around local X, Y, Z by +0.5 rad and check where childTrans ends up:
["X", "Y", "Z"].forEach((axis) => {
  const v = new THREE.Vector3(axis === "X" ? 1 : 0, axis === "Y" ? 1 : 0, axis === "Z" ? 1 : 0);
  const bendQ = new THREE.Quaternion().setFromAxisAngle(v, 0.5);
  // Test local multiplication:
  const newDir = childTrans.clone().applyQuaternion(bendQ);
  console.log(
    `Rotate around local ${axis} (+0.5): child pos changes from`,
    childTrans,
    "to",
    newDir,
  );
  const bendQNeg = new THREE.Quaternion().setFromAxisAngle(v, -0.5);
  const newDirNeg = childTrans.clone().applyQuaternion(bendQNeg);
  console.log(`Rotate around local ${axis} (-0.5): child pos changes to`, newDirNeg);
});
