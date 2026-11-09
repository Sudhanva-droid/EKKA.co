import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

function checkAnatomy(file) {
  const buf = fs.readFileSync(`public/assets/models/libhand/${file}`);
  const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

  const loader = new GLTFLoader();
  loader.parse(arrayBuf, "", (gltf) => {
    const carpals = gltf.scene.getObjectByName("carpals");
    const thumb = gltf.scene.getObjectByName("finger1joint3");
    const pinky = gltf.scene.getObjectByName("finger5joint3");
    const mid = gltf.scene.getObjectByName("finger3joint3");

    gltf.scene.updateMatrixWorld(true);
    const c = carpals.getWorldPosition(new THREE.Vector3());
    const t = thumb.getWorldPosition(new THREE.Vector3()).sub(c);
    const p = pinky.getWorldPosition(new THREE.Vector3()).sub(c);
    const m = mid.getWorldPosition(new THREE.Vector3()).sub(c);

    console.log(`\nModel: ${file}`);
    console.log(
      "  Middle (fingers dir):",
      m.toArray().map((v) => v.toFixed(3)),
    );
    console.log(
      "  Thumb relative     :",
      t.toArray().map((v) => v.toFixed(3)),
    );
    console.log(
      "  Pinky relative     :",
      p.toArray().map((v) => v.toFixed(3)),
    );

    // Let's test if cross(fingers, thumb - pinky) is palm normal:
    const thumbMinusPinky = t.clone().sub(p);
    const palmNormal = new THREE.Vector3().crossVectors(m, thumbMinusPinky).normalize();
    console.log(
      "  Palm Normal vector :",
      palmNormal.toArray().map((v) => v.toFixed(3)),
    );
  });
}

checkAnatomy("libhand_right.glb");
checkAnatomy("libhand_left.glb");
