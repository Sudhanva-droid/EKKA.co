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

const buf = fs.readFileSync("public/assets/models/hand-right.glb");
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

    const bones = {};
    skinnedMesh.skeleton.bones.forEach((b) => {
      bones[b.name] = b;
    });

    // Test curling index proximal, intermediate, distal
    const indexProx = bones["index-finger-phalanx-proximal"];
    const indexInter = bones["index-finger-phalanx-intermediate"];
    const indexDist = bones["index-finger-phalanx-distal"];
    const indexTip = bones["index-finger-tip"];

    const getTipWorldPos = () => {
      gltf.scene.updateMatrixWorld(true);
      return indexTip.getWorldPosition(new THREE.Vector3());
    };

    const p0 = getTipWorldPos();
    console.log("Rest tip pos:", p0);

    // Flex index finger into grip:
    // In local space, positive or negative X curls the fingers
    indexProx.rotateX(0.4);
    indexInter.rotateX(0.6);
    indexDist.rotateX(0.3);

    const p1 = getTipWorldPos();
    console.log("Gripped tip pos:", p1);
    console.log("Tip movement:", p1.clone().sub(p0));

    // Test thumb
    const thumbMeta = bones["thumb-metacarpal"];
    const thumbProx = bones["thumb-phalanx-proximal"];
    const thumbDist = bones["thumb-phalanx-distal"];
    const thumbTip = bones["thumb-tip"];

    const getThumbTip = () => {
      gltf.scene.updateMatrixWorld(true);
      return thumbTip.getWorldPosition(new THREE.Vector3());
    };

    const t0 = getThumbTip();
    console.log("Thumb tip rest:", t0);

    // Oppose thumb
    thumbMeta.rotateZ(-0.3);
    thumbProx.rotateX(0.3);
    thumbDist.rotateX(0.2);

    const t1 = getThumbTip();
    console.log("Thumb tip opposed:", t1);
    console.log("Thumb movement:", t1.clone().sub(t0));
  },
  (err) => console.error(err),
);
