import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const width = 1440;
const height = 900;
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
camera.position.set(0, 1.25, 3.15);
camera.lookAt(0, 0.65, 1.88);
camera.updateMatrixWorld(true);

function toScreen(v) {
  const p = v.clone().project(camera);
  return {
    x: Math.round(((p.x + 1) * width) / 2),
    y: Math.round(((-p.y + 1) * height) / 2),
    z: Number(p.z.toFixed(4)),
    worldZ: Number(v.z.toFixed(4)),
  };
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  const carpals = gltf.scene.getObjectByName("carpals");
  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);
  gltf.scene.position.sub(wristOffset);

  pivotGroup.scale.setScalar(0.065);

  // In GLTF raw space:
  // -X is fingers direction
  // -Y is palm facing
  // -Z is thumb (radial)
  // +Z is pinky (ulnar)
  // +Y is back of hand (dorsal)

  // We want:
  // 1. Fingers point UPWARDS (+Y) and slightly INWARD (-X)
  // 2. Palm faces INWARD (-X) towards card
  // 3. Back of hand faces OUTWARD (+X)
  // 4. Thumb faces FRONT (+Z) towards camera, pressing onto front card face
  // 5. Fingers curl BEHIND card (-Z)

  // Let's test orientation:
  // If we rotate around Z by -Math.PI / 2 (-90 deg):
  //   -X (fingers) -> +Y (up)
  //   -Y (palm) -> -X (inward)
  //   +Y (dorsal) -> +X (outward)
  //   -Z (thumb) -> -Z (away from camera!)
  // WAIT! -Z is thumb in raw space. If thumb is at -Z, then when looking from camera (+Z), -Z is BEHIND!
  // To make thumb face TOWARDS camera (+Z), we need to rotate around Y or invert!
  // Let's check:
  // If we rotate orientGroup:
  // Euler order default is XYZ.
  // Let's test different Euler angles to see where fingers, palm, thumb end up!

  function testAngles(rx, ry, rz) {
    orientGroup.rotation.set(rx, ry, rz);
    pivotGroup.position.set(0.23, 0.48, 1.84);
    pivotGroup.rotation.set(-0.25, -0.15, 0.05);
    pivotGroup.updateMatrixWorld(true);

    const f1j3 = gltf.scene.getObjectByName("finger1joint3"); // thumb tip
    const f2j3 = gltf.scene.getObjectByName("finger2joint3"); // index tip
    const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // middle tip
    const carp = gltf.scene.getObjectByName("carpals");

    const wCarp = carp.getWorldPosition(new THREE.Vector3());
    const wThumb = f1j3.getWorldPosition(new THREE.Vector3());
    const wIndex = f2j3.getWorldPosition(new THREE.Vector3());
    const wMid = f3j3.getWorldPosition(new THREE.Vector3());

    console.log(`\nAngles: rx=${rx.toFixed(2)}, ry=${ry.toFixed(2)}, rz=${rz.toFixed(2)}`);
    console.log(
      "  Carpals : world=",
      wCarp.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wCarp),
    );
    console.log(
      "  ThumbTip: world=",
      wThumb.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wThumb),
    );
    console.log(
      "  IndexTip: world=",
      wIndex.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wIndex),
    );
    console.log(
      "  MidTip  : world=",
      wMid.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wMid),
    );
    console.log(
      "  Thumb vs Card Z (card Z ~ 1.82):",
      (wThumb.z - 1.82).toFixed(3),
      "(positive = in front of card)",
    );
    console.log(
      "  Index vs Card Z (card Z ~ 1.82):",
      (wIndex.z - 1.82).toFixed(3),
      "(negative = behind card)",
    );
  }

  // Current angles: (0.15, 0.35, -Math.PI / 2 = -1.57)
  testAngles(0.15, 0.35, -Math.PI / 2);

  // Let's try rotating to bring thumb to +Z and palm inward:
  // e.g. rx = -0.3, ry = 0.6, rz = -Math.PI / 2
  testAngles(-0.3, 0.6, -Math.PI / 2);

  // What if rz = -Math.PI / 2, and we vary rx and ry:
  testAngles(0.4, 0.8, -1.6);
  testAngles(-0.4, 1.2, -1.6);
  testAngles(0.0, 1.0, -1.57);
});
