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

const buf = fs.readFileSync(
  "c:/Work/EKKA/New folder/ekka_site/public/assets/models/libhand_right.glb",
);
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
    let skinnedMesh;
    gltf.scene.traverse((obj) => {
      if (obj.isSkinnedMesh) skinnedMesh = obj;
    });
    console.log("Mesh:", skinnedMesh.name, "Bones count:", skinnedMesh.skeleton.bones.length);
    skinnedMesh.skeleton.bones.forEach((b, i) => {
      console.log(i, b.name, "pos:", b.position.toArray(), "rot:", b.rotation.toArray());
    });
  },
  (err) => console.error(err),
);
