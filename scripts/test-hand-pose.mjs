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
    console.log("Parsing generic-hand-right.glb...");
    const bonesByName = {};
    gltf.scene.traverse((obj) => {
      if (obj.isBone) {
        bonesByName[obj.name] = obj;
      }
    });

    console.log("Available bones:", Object.keys(bonesByName));

    // Inspect index proximal bone initial rotation
    const indexProx = bonesByName["index-finger-phalanx-proximal"];
    console.log("Index prox initial rot:", indexProx.rotation);
    console.log("Index prox initial quat:", indexProx.quaternion);

    // Test rotating on Z or X
    const q0 = indexProx.quaternion.clone();
    console.log("Clone successful:", q0);
  },
  (err) => console.error(err),
);
