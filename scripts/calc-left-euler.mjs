import * as THREE from "three";

// Basis for libhand_left.glb:
const leftFingers = new THREE.Vector3(4.195, -0.662, 0.09).normalize();
const leftThumb = new THREE.Vector3(3.528, -0.764, -0.779).normalize();
const leftPinky = new THREE.Vector3(3.063, -0.631, 0.879).normalize();
const leftRadial = new THREE.Vector3().subVectors(leftThumb, leftPinky).normalize();
const leftPalm = new THREE.Vector3(0.156, 0.987, -0.035).normalize();
const leftDorsal = leftPalm.clone().negate();

// Target for left hand:
// Fingers: UP (+Y = 0.85) and slightly inward (+X = 0.25), slightly tilted forward (-Z = -0.45)
const targetFingers = new THREE.Vector3(0.25, 0.85, -0.46).normalize();
// Palm: INWARD (+X = 0.90), slightly toward camera (+Z = 0.35)
const targetPalm = new THREE.Vector3(0.9, -0.15, 0.4).normalize();
const targetDorsal = targetPalm.clone().negate();
const targetRadial = new THREE.Vector3().crossVectors(targetDorsal, targetFingers).normalize();
const orthoDorsal = new THREE.Vector3().crossVectors(targetFingers, targetRadial).normalize();

const rawBasis = new THREE.Matrix4().makeBasis(leftFingers, leftRadial, leftDorsal);
const targetBasis = new THREE.Matrix4().makeBasis(targetFingers, targetRadial, orthoDorsal);
const rotMatrix = new THREE.Matrix4().multiplyMatrices(targetBasis, rawBasis.clone().invert());

const rotEuler = new THREE.Euler().setFromRotationMatrix(rotMatrix, "XYZ");
console.log("Left hand Euler angles:", [rotEuler.x, rotEuler.y, rotEuler.z]);
