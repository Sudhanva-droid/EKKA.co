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

    console.log("SkinnedMesh skeleton bone count:", skinnedMesh.skeleton.bones.length);
    skinnedMesh.skeleton.bones.forEach((b, i) => {
      console.log(`Bone ${i}: ${b.name}, parent: ${b.parent ? b.parent.name : "none"}`);
    });
  },
  (err) => console.error(err),
);
