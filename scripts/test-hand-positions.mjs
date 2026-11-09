import fs from "node:fs";
import * as THREE from "three";

const buf = fs.readFileSync("public/assets/models/libhand_right.glb");
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);

// Let's inspect the inverseBindMatrices for joints to get their exact rest world positions!
const binOffset = 20 + jsonLen + 8; // start of BIN chunk data
const binBuf = buf.subarray(binOffset);

// Accessor 12 is inverseBindMatrices
const acc12 = gltf.accessors[12];
const bv12 = gltf.bufferViews[acc12.bufferView];
const matBytes = binBuf.subarray(bv12.byteOffset, bv12.byteOffset + bv12.byteLength);
const floatArr = new Float32Array(matBytes.buffer, matBytes.byteOffset, matBytes.byteLength / 4);

const skinJoints = gltf.skins[0].joints;
console.log("Total joints:", skinJoints.length);

for (let j = 0; j < skinJoints.length; j++) {
  const nodeIdx = skinJoints[j];
  const nodeName = gltf.nodes[nodeIdx].name;
  const m = new THREE.Matrix4().fromArray(floatArr, j * 16);
  // IBM = worldToBoneMatrix => BoneToWorld = IBM.invert()
  const bindWorld = m.clone().invert();
  const pos = new THREE.Vector3();
  const rot = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  bindWorld.decompose(pos, rot, scale);
  console.log(j, nodeName, "bindWorldPos:", pos.x.toFixed(3), pos.y.toFixed(3), pos.z.toFixed(3));
}
