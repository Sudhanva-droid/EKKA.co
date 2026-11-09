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

const buf = fs.readFileSync("public/assets/models/generic-hand-right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
    let skinnedMesh = null;
    gltf.scene.traverse((obj) => {
      if (obj.isSkinnedMesh) skinnedMesh = obj;
    });

    const indexProx = gltf.scene.getObjectByName("index-finger-phalanx-proximal");
    const indexTip = gltf.scene.getObjectByName("index-finger-tip");

    const getTipWorldPos = () => {
      gltf.scene.updateMatrixWorld(true);
      return indexTip.getWorldPosition(new THREE.Vector3());
    };

    const initialTipPos = getTipWorldPos();
    console.log("Initial tip position:", initialTipPos);

    const baseQ = indexProx.quaternion.clone();

    // Test rotation around local X
    indexProx.quaternion
      .copy(baseQ)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.5));
    const tipPosX = getTipWorldPos();
    console.log(
      "Tip pos after +0.5 rad local X:",
      tipPosX,
      "diff:",
      tipPosX.clone().sub(initialTipPos),
    );

    // Test rotation around local Y
    indexProx.quaternion
      .copy(baseQ)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.5));
    const tipPosY = getTipWorldPos();
    console.log(
      "Tip pos after +0.5 rad local Y:",
      tipPosY,
      "diff:",
      tipPosY.clone().sub(initialTipPos),
    );

    // Test rotation around local Z
    indexProx.quaternion
      .copy(baseQ)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.5));
    const tipPosZ = getTipWorldPos();
    console.log(
      "Tip pos after +0.5 rad local Z:",
      tipPosZ,
      "diff:",
      tipPosZ.clone().sub(initialTipPos),
    );
  },
  (err) => console.error(err),
);
