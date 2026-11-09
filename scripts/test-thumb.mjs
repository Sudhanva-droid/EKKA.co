import fs from "node:fs";
import * as THREE from "three";

const buf = fs.readFileSync("public/assets/models/libhand_right.glb");
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);

// Thumb joints:
// Node 5: finger1joint1
// Node 4: finger1joint2
// Node 3: finger1joint3
console.log("finger1joint1 trans:", gltf.nodes[5].translation);
console.log("finger1joint2 trans:", gltf.nodes[4].translation);
console.log("finger1joint3 trans:", gltf.nodes[3].translation);

const binBuf = buf.subarray(20 + jsonLen + 8);
const acc12 = gltf.accessors[12];
const bv12 = gltf.bufferViews[acc12.bufferView];
const matBytes = binBuf.subarray(bv12.byteOffset, bv12.byteOffset + bv12.byteLength);
const floatArr = new Float32Array(matBytes.buffer, matBytes.byteOffset, matBytes.byteLength / 4);
const skinJoints = gltf.skins[0].joints;

[5, 4, 3].forEach((nodeIdx) => {
  const jIndex = skinJoints.indexOf(nodeIdx);
  const m = new THREE.Matrix4().fromArray(floatArr, jIndex * 16).invert();
  const localX = new THREE.Vector3(1, 0, 0)
    .applyMatrix4(m)
    .sub(new THREE.Vector3().applyMatrix4(m));
  const localY = new THREE.Vector3(0, 1, 0)
    .applyMatrix4(m)
    .sub(new THREE.Vector3().applyMatrix4(m));
  const localZ = new THREE.Vector3(0, 0, 1)
    .applyMatrix4(m)
    .sub(new THREE.Vector3().applyMatrix4(m));
  console.log(gltf.nodes[nodeIdx].name, "localX:", localX, "localY:", localY, "localZ:", localZ);
});
