import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_left.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  let skinnedMesh = null;
  gltf.scene.traverse((obj) => {
    if (obj.isSkinnedMesh) skinnedMesh = obj;
  });

  console.log("Left SkinnedMesh:", skinnedMesh ? skinnedMesh.name : "null");
  console.log("Vertices:", skinnedMesh.geometry.attributes.position.count);
  console.log("Faces:", skinnedMesh.geometry.index.count / 3);
  console.log("Skeleton bones:", skinnedMesh.skeleton.bones.length);

  const box = new THREE.Box3().setFromObject(gltf.scene);
  console.log("Left hand size:", box.getSize(new THREE.Vector3()));
});
