import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

// FileReader polyfill for GLTFLoader and GLTFExporter
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      if (this.onload) this.onload({ target: this });
      if (this.onloadend) this.onloadend({ target: this });
    });
  }
};

const outputDir = path.resolve("public/assets/models");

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

async function processHand(isRight = true) {
  const side = isRight ? "right" : "left";
  const sourcePath = path.join(outputDir, `generic-hand-${side}.glb`);
  const buf = fs.readFileSync(sourcePath);
  const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

  const loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    loader.parse(
      arrayBuf,
      "",
      async (gltf) => {
        let skinnedMesh = null;
        gltf.scene.traverse((obj) => {
          if (obj.isSkinnedMesh) skinnedMesh = obj;
        });

        if (!skinnedMesh) {
          return reject(new Error("No skinned mesh found"));
        }

        const bones = skinnedMesh.skeleton.bones;
        const boneMap = new Map();
        bones.forEach((b) => boneMap.set(b.name, b));

        const wrist = boneMap.get("wrist");

        // Establish anatomical FK hierarchy: attach 5 finger chains to wrist
        chains.forEach((chain) => {
          const rootJoint = boneMap.get(chain[0]);
          if (rootJoint && wrist) {
            wrist.attach(rootJoint);
            for (let i = 0; i < chain.length - 1; i++) {
              const parentBone = boneMap.get(chain[i]);
              const childBone = boneMap.get(chain[i + 1]);
              if (parentBone && childBone) {
                parentBone.attach(childBone);
              }
            }
          }
        });

        gltf.scene.updateMatrixWorld(true);
        skinnedMesh.bind(new THREE.Skeleton(bones));

        console.log(
          `Successfully built anatomical hierarchy for ${side} hand (${skinnedMesh.geometry.attributes.position.count} vertices, 25 bones)`,
        );

        // Export as optimized GLB
        const exporter = new GLTFExporter();
        exporter.parse(
          gltf.scene,
          (glb) => {
            const destPath = path.join(outputDir, `hand-${side}.glb`);
            fs.writeFileSync(destPath, Buffer.from(glb));
            console.log(
              `Saved updated hand model: ${destPath} (${fs.statSync(destPath).size} bytes)`,
            );
            resolve(destPath);
          },
          reject,
          { binary: true },
        );
      },
      reject,
    );
  });
}

async function main() {
  await processHand(true);
  await processHand(false);
  console.log("All realistic rigged hand models generated successfully!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
