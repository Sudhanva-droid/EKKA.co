import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      if (this.onload) this.onload({ target: this });
    });
  }
};

const buf = fs.readFileSync("public/assets/models/hand-right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  let skinnedMesh = null;
  gltf.scene.traverse((obj) => {
    if (obj.isSkinnedMesh) skinnedMesh = obj;
  });

  const bones = skinnedMesh.skeleton.bones;
  const boneMap = new Map();
  const restQuats = new Map();

  bones.forEach((b) => {
    boneMap.set(b.name, b);
    restQuats.set(b.name, b.quaternion.clone());
  });

  function applyRealisticPose(progress, isRight = true) {
    const p = Math.max(0, Math.min(1, progress));
    const sign = isRight ? 1 : -1;

    // Curl factor
    let curl = 0.1; // Rest
    if (p < 0.35) {
      curl = THREE.MathUtils.lerp(0.1, 0.65, p / 0.35);
    } else {
      curl = THREE.MathUtils.lerp(0.65, 0.62, (p - 0.35) / 0.65);
    }

    // Fingers
    const fingers = ["index-finger", "middle-finger", "ring-finger", "pinky-finger"];
    fingers.forEach((f) => {
      const prox = boneMap.get(`${f}-phalanx-proximal`);
      const inter = boneMap.get(`${f}-phalanx-intermediate`);
      const dist = boneMap.get(`${f}-phalanx-distal`);

      if (prox) {
        prox.quaternion
          .copy(restQuats.get(`${f}-phalanx-proximal`))
          .multiply(
            new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), curl * 0.7),
          );
      }
      if (inter) {
        inter.quaternion
          .copy(restQuats.get(`${f}-phalanx-intermediate`))
          .multiply(
            new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), curl * 0.9),
          );
      }
      if (dist) {
        dist.quaternion
          .copy(restQuats.get(`${f}-phalanx-distal`))
          .multiply(
            new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), curl * 0.5),
          );
      }
    });

    // Thumb opposition
    const thumbMeta = boneMap.get("thumb-metacarpal");
    const thumbProx = boneMap.get("thumb-phalanx-proximal");
    const thumbDist = boneMap.get("thumb-phalanx-distal");

    if (thumbMeta) {
      thumbMeta.quaternion
        .copy(restQuats.get("thumb-metacarpal"))
        .multiply(
          new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -curl * 0.4 * sign),
        );
    }
    if (thumbProx) {
      thumbProx.quaternion
        .copy(restQuats.get("thumb-phalanx-proximal"))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), curl * 0.45));
    }
    if (thumbDist) {
      thumbDist.quaternion
        .copy(restQuats.get("thumb-phalanx-distal"))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), curl * 0.3));
    }
  }

  applyRealisticPose(0, true);
  console.log("Rest pose applied cleanly!");
  applyRealisticPose(0.35, true);
  console.log("Grip pose applied cleanly!");
  applyRealisticPose(1.0, true);
  console.log("Present pose applied cleanly!");
});
