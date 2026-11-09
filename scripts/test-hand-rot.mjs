import * as THREE from "three";

const vFingers = new THREE.Vector3(-1, 0, 0); // native fingertips
const vPalm = new THREE.Vector3(0, -1, 0); // native palm
const vThumb = new THREE.Vector3(0, 0, -1); // native thumb
const vWrist = new THREE.Vector3(1, 0, 0); // native wrist/forearm

// Desired mappings:
// vWrist: coming from bottom-right (+0.55, -0.70, +0.45)
// vThumb: pressing on front face of card (-0.20, +0.35, +0.91)
// vFingers: curling behind card (-0.55, +0.35, -0.76)

const c0 = new THREE.Vector3(0.55, -0.7, 0.45).normalize(); // native X (wrist)
const c2 = new THREE.Vector3(0.2, -0.35, -0.91).normalize(); // native Z (pinky side)
const c1 = new THREE.Vector3().crossVectors(c2, c0).normalize();
c2.crossVectors(c0, c1).normalize();

const m = new THREE.Matrix4().makeBasis(c0, c1, c2);
const q = new THREE.Quaternion().setFromRotationMatrix(m);
const e = new THREE.Euler().setFromQuaternion(q, "XYZ");

console.log("Refined Euler angles (XYZ):", e.x.toFixed(3), e.y.toFixed(3), e.z.toFixed(3));
console.log("vFingers mapped:", vFingers.clone().applyQuaternion(q));
console.log("vPalm mapped:", vPalm.clone().applyQuaternion(q));
console.log("vThumb mapped:", vThumb.clone().applyQuaternion(q));
console.log("vWrist mapped:", vWrist.clone().applyQuaternion(q));
