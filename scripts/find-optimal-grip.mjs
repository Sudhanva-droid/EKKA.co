import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  const carpals = gltf.scene.getObjectByName("carpals");
  const f1j3 = gltf.scene.getObjectByName("finger1joint3"); // thumb tip
  const f2j3 = gltf.scene.getObjectByName("finger2joint3"); // index tip
  const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // middle tip
  const f5j3 = gltf.scene.getObjectByName("finger5joint3"); // pinky tip

  gltf.scene.updateMatrixWorld(true);
  const cPos = carpals.getWorldPosition(new THREE.Vector3());

  // Vector from carpals to middle tip (fingers direction in raw space)
  const vFingers = f3j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
  // Vector from carpals to thumb tip (thumb direction)
  const vThumb = f1j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
  // Vector from carpals to pinky tip (pinky direction)
  const vPinky = f5j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
  // Hand normal (dorsal / palm normal): cross product of fingers and pinky-to-thumb
  const vRadial = new THREE.Vector3().subVectors(vThumb, vPinky).normalize();
  const vDorsal = new THREE.Vector3().crossVectors(vFingers, vRadial).normalize();
  const vPalm = vDorsal.clone().negate();

  console.log("Raw unit vectors in GLTF right hand space:");
  console.log(
    "  Fingers:",
    vFingers.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "  Thumb  :",
    vThumb.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "  Palm   :",
    vPalm.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "  Dorsal :",
    vDorsal.toArray().map((v) => v.toFixed(3)),
  );

  // For a RIGHT hand gripping the right edge of a card presented to the camera:
  // Camera is at (0, 1.25, 3.15), Card is at (0, 0.64, 1.82).
  // Target direction for Fingers: UP (+Y) and slightly inward (-X): e.g. (-0.2, 0.95, -0.2)
  // Target direction for Palm: INWARD towards card center (-X) and slightly facing camera (+Z): e.g. (-0.85, 0.1, 0.5)
  // Target direction for Thumb: curls onto front of card (+Z, -X)
  // Let's create an orthonormal rotation matrix from target directions!

  const targetFingers = new THREE.Vector3(-0.25, 0.92, -0.28).normalize();
  const targetPalm = new THREE.Vector3(-0.9, -0.15, 0.4).normalize();
  // Dorsal is -targetPalm
  const targetDorsal = targetPalm.clone().negate();
  // Radial (thumb side): cross(targetDorsal, targetFingers)
  const targetRadial = new THREE.Vector3().crossVectors(targetDorsal, targetFingers).normalize();
  // Recalculate orthogonal dorsal
  const orthoDorsal = new THREE.Vector3().crossVectors(targetFingers, targetRadial).normalize();

  // Matrix transforming raw basis (vFingers, vRadial, vDorsal) to target basis:
  const rawBasis = new THREE.Matrix4().makeBasis(vFingers, vRadial, vDorsal);
  const targetBasis = new THREE.Matrix4().makeBasis(targetFingers, targetRadial, orthoDorsal);
  const rotMatrix = new THREE.Matrix4().multiplyMatrices(targetBasis, rawBasis.clone().invert());

  const rotEuler = new THREE.Euler().setFromRotationMatrix(rotMatrix, "XYZ");
  console.log("\nComputed Euler angles (XYZ) to achieve natural gripping orientation:");
  console.log(
    `  rx = ${rotEuler.x.toFixed(4)}, ry = ${rotEuler.y.toFixed(4)}, rz = ${rotEuler.z.toFixed(4)}`,
  );

  // Verify resulting bone positions
  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);
  gltf.scene.position.sub(cPos);
  pivotGroup.scale.setScalar(0.065);
  orientGroup.rotation.copy(rotEuler);

  pivotGroup.position.set(0.24, 0.5, 1.83);
  pivotGroup.updateMatrixWorld(true);

  const resThumb = f1j3.getWorldPosition(new THREE.Vector3());
  const resIndex = f2j3.getWorldPosition(new THREE.Vector3());
  const resMid = f3j3.getWorldPosition(new THREE.Vector3());

  console.log("\nResulting world positions at presentation pose:");
  console.log(
    "  Thumb Tip :",
    resThumb.toArray().map((v) => v.toFixed(3)),
    "Z rel to card:",
    (resThumb.z - 1.82).toFixed(3),
  );
  console.log(
    "  Index Tip :",
    resIndex.toArray().map((v) => v.toFixed(3)),
    "Z rel to card:",
    (resIndex.z - 1.82).toFixed(3),
  );
  console.log(
    "  Middle Tip:",
    resMid.toArray().map((v) => v.toFixed(3)),
    "Z rel to card:",
    (resMid.z - 1.82).toFixed(3),
  );
});
