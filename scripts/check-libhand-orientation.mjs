import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  const carpals = gltf.scene.getObjectByName("carpals");
  const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // Middle finger tip

  gltf.scene.updateMatrixWorld(true);
  const wristPos = carpals.getWorldPosition(new THREE.Vector3());
  const tipPos = f3j3.getWorldPosition(new THREE.Vector3());

  const handDir = new THREE.Vector3().subVectors(tipPos, wristPos).normalize();
  console.log(
    "Wrist pos:",
    wristPos.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Middle tip pos:",
    tipPos.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Vector from wrist to tip:",
    handDir.toArray().map((v) => v.toFixed(3)),
  );

  // Check thumb position relative to middle finger to determine palm normal
  const thumbTip = gltf.scene
    .getObjectByName("finger1joint3")
    .getWorldPosition(new THREE.Vector3());
  const pinkyTip = gltf.scene
    .getObjectByName("finger5joint3")
    .getWorldPosition(new THREE.Vector3());
  const acrossHand = new THREE.Vector3().subVectors(pinkyTip, thumbTip).normalize();
  const palmNormal = new THREE.Vector3().crossVectors(handDir, acrossHand).normalize();

  console.log(
    "Vector across hand (thumb to pinky):",
    acrossHand.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Palm normal vector:",
    palmNormal.toArray().map((v) => v.toFixed(3)),
  );
});
