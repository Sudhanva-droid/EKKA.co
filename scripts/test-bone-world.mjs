import fs from "node:fs";
import * as THREE from "three";

const buf = fs.readFileSync("public/assets/models/libhand_right.glb");
const jsonLen = buf.readUInt32LE(12);
const jsonStr = buf.toString("utf8", 20, 20 + jsonLen);
const gltf = JSON.parse(jsonStr);
const binBuf = buf.subarray(20 + jsonLen + 8);

const acc12 = gltf.accessors[12];
const bv12 = gltf.bufferViews[acc12.bufferView];
const matBytes = binBuf.subarray(bv12.byteOffset, bv12.byteOffset + bv12.byteLength);
const floatArr = new Float32Array(matBytes.buffer, matBytes.byteOffset, matBytes.byteLength / 4);

const skinJoints = gltf.skins[0].joints;

// Let's inspect joint 12 (finger2joint2)
// joint index 12 in skinJoints is node 8
const jIndex = skinJoints.indexOf(8);
const m = new THREE.Matrix4().fromArray(floatArr, jIndex * 16).invert();
console.log("finger2joint2 boneToWorld:");
const localX = new THREE.Vector3(1, 0, 0).applyMatrix4(m).sub(new THREE.Vector3().applyMatrix4(m));
const localY = new THREE.Vector3(0, 1, 0).applyMatrix4(m).sub(new THREE.Vector3().applyMatrix4(m));
const localZ = new THREE.Vector3(0, 0, 1).applyMatrix4(m).sub(new THREE.Vector3().applyMatrix4(m));
console.log("Local X in world:", localX.x.toFixed(3), localX.y.toFixed(3), localX.z.toFixed(3));
console.log(
  "Local Y in world (bone length):",
  localY.x.toFixed(3),
  localY.y.toFixed(3),
  localY.z.toFixed(3),
);
console.log("Local Z in world:", localZ.x.toFixed(3), localZ.y.toFixed(3), localZ.z.toFixed(3));

// And what direction is the palm in world?
// Carpals to palm:
const carpalsPos = new THREE.Vector3().applyMatrix4(
  new THREE.Matrix4().fromArray(floatArr, skinJoints.indexOf(20) * 16).invert(),
);
const knucklePos = new THREE.Vector3().applyMatrix4(
  new THREE.Matrix4().fromArray(floatArr, skinJoints.indexOf(9) * 16).invert(),
);
console.log(
  "Carpals pos:",
  carpalsPos.x.toFixed(3),
  carpalsPos.y.toFixed(3),
  carpalsPos.z.toFixed(3),
);
console.log(
  "Knuckle pos:",
  knucklePos.x.toFixed(3),
  knucklePos.y.toFixed(3),
  knucklePos.z.toFixed(3),
);
