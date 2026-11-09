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

const buf = fs.readFileSync(
  "C:/Users/aakar/.gemini/antigravity-ide/brain/88115884-751a-466c-9e2c-9d9af8ccd2f7/scratch/package/dist/profiles/generic-hand/right.glb",
);
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
    console.log("GLTF loaded successfully!");
    gltf.scene.traverse((obj) => {
      if (obj.isSkinnedMesh) {
        console.log("Found SkinnedMesh:", {
          name: obj.name,
          verts: obj.geometry.attributes.position.count,
          faces: obj.geometry.index ? obj.geometry.index.count / 3 : 0,
          bones: obj.skeleton ? obj.skeleton.bones.length : 0,
          hasNormals: !!obj.geometry.attributes.normal,
          hasUVs: !!obj.geometry.attributes.uv,
          material: obj.material
            ? {
                type: obj.material.type,
                name: obj.material.name,
                color: obj.material.color,
                map: !!obj.material.map,
                roughness: obj.material.roughness,
                metalness: obj.material.metalness,
              }
            : null,
        });
      }
    });
  },
  (err) => console.error(err),
);
