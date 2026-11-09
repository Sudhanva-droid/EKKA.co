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
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
    console.log("Testing LibHand bone flexion...");
    const f2j1 = gltf.scene.getObjectByName("finger2joint1");
    const f2j2 = gltf.scene.getObjectByName("finger2joint2");
    const f2j3 = gltf.scene.getObjectByName("finger2joint3");

    console.log("f2j1 initial rotation:", f2j1.rotation.toArray());
    console.log("f2j2 initial rotation:", f2j2.rotation.toArray());
    console.log("f2j3 initial rotation:", f2j3.rotation.toArray());

    const baseQ1 = f2j1.quaternion.clone();
    const baseQ2 = f2j2.quaternion.clone();
    const baseQ3 = f2j3.quaternion.clone();

    // In LibHand, bones are oriented along local Y or Z.
    // Let's test rotating around local X, Y, Z by +0.3 radians
    for (const axisName of ["X", "Y", "Z"]) {
      const axis = new THREE.Vector3(
        axisName === "X" ? 1 : 0,
        axisName === "Y" ? 1 : 0,
        axisName === "Z" ? 1 : 0,
      );
      f2j1.quaternion.copy(baseQ1).multiply(new THREE.Quaternion().setFromAxisAngle(axis, 0.5));
      gltf.scene.updateMatrixWorld(true);
      const tipPos = f2j3.getWorldPosition(new THREE.Vector3());
      console.log(
        `Tip pos with +0.5 rad on local ${axisName}:`,
        tipPos.toArray().map((v) => v.toFixed(3)),
      );
    }
  },
  (err) => console.error(err),
);
