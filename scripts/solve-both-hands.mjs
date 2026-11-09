import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

function solveHand(filename, isRight) {
  const buf = fs.readFileSync(`public/assets/models/libhand/${filename}`);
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

    const vFingers = f3j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
    const vThumb = f1j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
    const vPinky = f5j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
    const vRadial = new THREE.Vector3().subVectors(vThumb, vPinky).normalize();
    const vDorsal = new THREE.Vector3().crossVectors(vFingers, vRadial).normalize();
    const vPalm = vDorsal.clone().negate();

    const sign = isRight ? 1 : -1;
    // For right hand: fingers lean slightly inward (-0.25), palm faces inward (-0.90)
    // For left hand: fingers lean slightly inward (+0.25), palm faces inward (+0.90)
    const targetFingers = new THREE.Vector3(-0.25 * sign, 0.92, -0.28).normalize();
    const targetPalm = new THREE.Vector3(-0.9 * sign, -0.15, 0.4).normalize();
    const targetDorsal = targetPalm.clone().negate();
    const targetRadial = new THREE.Vector3().crossVectors(targetDorsal, targetFingers).normalize();
    const orthoDorsal = new THREE.Vector3().crossVectors(targetFingers, targetRadial).normalize();

    const rawBasis = new THREE.Matrix4().makeBasis(vFingers, vRadial, vDorsal);
    const targetBasis = new THREE.Matrix4().makeBasis(targetFingers, targetRadial, orthoDorsal);
    const rotMatrix = new THREE.Matrix4().multiplyMatrices(targetBasis, rawBasis.clone().invert());

    const rotEuler = new THREE.Euler().setFromRotationMatrix(rotMatrix, "XYZ");
    console.log(`\n=== Hand: ${filename} (isRight: ${isRight}) ===`);
    console.log(
      `Computed Euler (XYZ): [${rotEuler.x.toFixed(4)}, ${rotEuler.y.toFixed(4)}, ${rotEuler.z.toFixed(4)}]`,
    );

    // Verify bone positions
    const pivotGroup = new THREE.Group();
    const orientGroup = new THREE.Group();
    pivotGroup.add(orientGroup);
    orientGroup.add(gltf.scene);
    gltf.scene.position.sub(cPos);
    pivotGroup.scale.setScalar(0.065);
    orientGroup.rotation.copy(rotEuler);

    pivotGroup.position.set(0.24 * sign, 0.5, 1.83);
    pivotGroup.updateMatrixWorld(true);

    const resThumb = f1j3.getWorldPosition(new THREE.Vector3());
    const resIndex = f2j3.getWorldPosition(new THREE.Vector3());
    const resMid = f3j3.getWorldPosition(new THREE.Vector3());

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
}

solveHand("libhand_right.glb", true);
solveHand("libhand_left.glb", false);
