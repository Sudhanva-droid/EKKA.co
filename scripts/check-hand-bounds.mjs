import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// FileReader polyfill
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
    const box = new THREE.Box3().setFromObject(gltf.scene);
    console.log("Right hand bounds min:", box.min, "max:", box.max);
    console.log("Size:", box.getSize(new THREE.Vector3()));

    // Check bone hierarchy
    let wristBone = null;
    gltf.scene.traverse((obj) => {
      if (obj.isBone && obj.name === "wrist") {
        wristBone = obj;
      }
    });
    console.log("Wrist bone parent:", wristBone ? wristBone.parent.name : "null");
  },
  (err) => console.error(err),
);
