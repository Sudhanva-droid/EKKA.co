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

    const bones = skinnedMesh.skeleton.bones;
    const boneMap = new Map();
    bones.forEach((b) => boneMap.set(b.name, b));

    const chains = [
      ["thumb-metacarpal", "thumb-phalanx-proximal", "thumb-phalanx-distal", "thumb-tip"],
      [
        "index-finger-metacarpal",
        "index-finger-phalanx-proximal",
        "index-finger-phalanx-intermediate",
        "index-finger-phalanx-distal",
        "index-finger-tip",
      ],
      [
        "middle-finger-metacarpal",
        "middle-finger-phalanx-proximal",
        "middle-finger-phalanx-intermediate",
        "middle-finger-phalanx-distal",
        "middle-finger-tip",
      ],
      [
        "ring-finger-metacarpal",
        "ring-finger-phalanx-proximal",
        "ring-finger-phalanx-intermediate",
        "ring-finger-phalanx-distal",
        "ring-finger-tip",
      ],
      [
        "pinky-finger-metacarpal",
        "pinky-finger-phalanx-proximal",
        "pinky-finger-phalanx-intermediate",
        "pinky-finger-phalanx-distal",
        "pinky-finger-tip",
      ],
    ];

    const wrist = boneMap.get("wrist");

    // Establish anatomical hierarchy
    chains.forEach((chain) => {
      const rootJoint = boneMap.get(chain[0]);
      wrist.attach(rootJoint);
      for (let i = 0; i < chain.length - 1; i++) {
        const parentBone = boneMap.get(chain[i]);
        const childBone = boneMap.get(chain[i + 1]);
        parentBone.attach(childBone);
      }
    });

    gltf.scene.updateMatrixWorld(true);
    skinnedMesh.bind(new THREE.Skeleton(bones));

    const indexProx = boneMap.get("index-finger-phalanx-proximal");
    const indexTip = boneMap.get("index-finger-tip");

    const p0 = indexTip.getWorldPosition(new THREE.Vector3());
    console.log("Tip pos before flexion:", p0);

    indexProx.rotateX(0.5);
    gltf.scene.updateMatrixWorld(true);
    const p1 = indexTip.getWorldPosition(new THREE.Vector3());
    console.log("Tip pos after indexProx.rotateX(0.5):", p1);
    console.log("Displacement:", p1.clone().sub(p0));
  },
  (err) => console.error(err),
);
