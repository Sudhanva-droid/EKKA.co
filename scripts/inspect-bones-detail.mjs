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
    const bones = [];
    gltf.scene.traverse((obj) => {
      if (obj.isBone) {
        bones.push({
          name: obj.name,
          parent: obj.parent?.name,
          pos: [obj.position.x, obj.position.y, obj.position.z],
          rot: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
        });
      }
    });
    console.log("Total bones:", bones.length);
    console.log(JSON.stringify(bones, null, 2));
  },
  (err) => console.error(err),
);
