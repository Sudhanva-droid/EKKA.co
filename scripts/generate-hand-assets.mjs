import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";

// Node.js FileReader polyfill for GLTFExporter
if (typeof globalThis.FileReader === "undefined") {
  class NodeFileReader {
    constructor() {
      this.result = null;
      this.onload = null;
      this.onerror = null;
    }
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          this.result = buf;
          if (this.onload) this.onload({ target: this });
          if (this.onloadend) this.onloadend({ target: this });
        })
        .catch((err) => {
          if (this.onerror) this.onerror(err);
          if (this.onloadend) this.onloadend({ target: this });
        });
    }
  }
  globalThis.FileReader = NodeFileReader;
}

import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

console.log("Generating high-detail anatomical 3D hand models...");

// Ensure output directories exist
const outputDir = path.resolve("public/assets/models");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

/**
 * Builds an anatomically credible human hand BufferGeometry with skinning weights.
 *
 * @param {boolean} isRightHand True for right hand, false for left hand (mirrored radially).
 */
export function buildAnatomicalHandGeometry(isRightHand = true) {
  const sign = isRightHand ? 1 : -1;

  const positions = [];
  const uvs = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  // Bone Index Mapping:
  // 0: Wrist
  // 1: Palm
  // 2: Thumb CMC, 3: Thumb MCP, 4: Thumb IP
  // 5: Index MCP, 6: Index PIP, 7: Index DIP
  // 8: Middle MCP, 9: Middle PIP, 10: Middle DIP
  // 11: Ring MCP, 12: Ring PIP, 13: Ring DIP
  // 14: Pinky MCP, 15: Pinky PIP, 16: Pinky DIP

  // Helper to append a single vertex
  function addVertex(x, y, z, u, v, b0, w0, b1 = 0, w1 = 0) {
    const idx = positions.length / 3;
    positions.push(x * sign, y, z);
    uvs.push(u, v);
    skinIndices.push(b0, b1, 0, 0);
    skinWeights.push(w0, w1, 0, 0);
    return idx;
  }

  // Helper to add an anatomically profiled cross-section ring
  // theta = 0: top/dorsal (+Y), theta = PI/2: lateral, theta = PI: palmar/volar (-Y)
  function addLoftRing(
    center,
    radiusX,
    radiusY,
    segments = 20,
    uCoord = 0,
    b0 = 0,
    w0 = 1,
    b1 = 0,
    w1 = 0,
    options = {},
  ) {
    const { dorsalRidge = 0, volarFlattening = 0, lateralCondyle = 0 } = options;
    const ringIndices = [];
    for (let i = 0; i < segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      let rx = radiusX;
      const ry = radiusY;

      // Sculpt lateral condyle widening
      if (lateralCondyle > 0) {
        rx += lateralCondyle * Math.abs(cosT);
      }

      const vx = center.x + cosT * rx;
      let vy = center.y + sinT * ry;
      const vz = center.z;

      // Sculpt dorsal extensor knuckle ridge
      if (dorsalRidge > 0 && sinT > 0.2) {
        vy += dorsalRidge * Math.pow(sinT, 2);
      }

      // Sculpt palmar volar fleshy flattening
      if (volarFlattening > 0 && sinT < -0.1) {
        vy -= volarFlattening * Math.pow(Math.abs(sinT), 1.5);
      }

      const vCoord = i / segments;
      const idx = addVertex(vx, vy, vz, uCoord, vCoord, b0, w0, b1, w1);
      ringIndices.push(idx);
    }
    return ringIndices;
  }

  // Helper to bridge two vertex rings with quads (two triangles each)
  function bridgeRings(ringA, ringB) {
    const n = ringA.length;
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      const a0 = ringA[i];
      const a1 = ringA[next];
      const b0 = ringB[i];
      const b1 = ringB[next];

      if (sign > 0) {
        indices.push(a0, b0, a1);
        indices.push(a1, b0, b1);
      } else {
        indices.push(a0, a1, b0);
        indices.push(a1, b1, b0);
      }
    }
  }

  const segs = 20;

  // 1. CARPUS / WRIST & PALM WITH THENAR / HYPOTHENAR CONTOURS
  const rW0 = addLoftRing(new THREE.Vector3(0, 0, -0.065), 0.082, 0.052, segs, 0.0, 0, 1.0);
  const rW1 = addLoftRing(
    new THREE.Vector3(0, 0.002, -0.02),
    0.092,
    0.056,
    segs,
    0.1,
    0,
    0.8,
    1,
    0.2,
    {
      dorsalRidge: 0.003,
    },
  );
  const rP0 = addLoftRing(
    new THREE.Vector3(0, 0.005, 0.03),
    0.104,
    0.06,
    segs,
    0.22,
    0,
    0.4,
    1,
    0.6,
    {
      volarFlattening: 0.004,
    },
  );
  const rP1 = addLoftRing(
    new THREE.Vector3(0, 0.006, 0.085),
    0.118,
    0.064,
    segs,
    0.38,
    1,
    0.8,
    0,
    0.2,
    {
      dorsalRidge: 0.004,
      volarFlattening: 0.006,
    },
  );
  const rP2 = addLoftRing(
    new THREE.Vector3(0, 0.007, 0.135),
    0.122,
    0.056,
    segs,
    0.52,
    1,
    1.0,
    0,
    0,
    {
      dorsalRidge: 0.005,
      volarFlattening: 0.005,
    },
  );
  const rP3 = addLoftRing(new THREE.Vector3(0, 0.006, 0.155), 0.124, 0.05, segs, 0.6, 1, 1.0);

  bridgeRings(rW0, rW1);
  bridgeRings(rW1, rP0);
  bridgeRings(rP0, rP1);
  bridgeRings(rP1, rP2);
  bridgeRings(rP2, rP3);

  // 2. HIGH-DEFINITION FINGER RAYS GENERATOR
  // Builds multi-ring digits with knuckle condyles, tendon slopes, volar pads, and nail plates
  function buildDigit(baseX, baseY, baseZ, length, baseRadius, bMCP, bPIP, bDIP) {
    const p1Len = length * 0.42;
    const p2Len = length * 0.32;
    const p3Len = length * 0.26;

    // Phalanx 1 (Proximal): MCP knuckle base -> apex -> mid -> PIP pre-joint
    const r0 = addLoftRing(
      new THREE.Vector3(baseX, baseY, baseZ),
      baseRadius,
      baseRadius * 0.94,
      segs,
      0.6,
      bMCP,
      0.85,
      1,
      0.15,
    );
    const r1 = addLoftRing(
      new THREE.Vector3(baseX, baseY + 0.002, baseZ + p1Len * 0.22),
      baseRadius * 1.06,
      baseRadius * 1.02,
      segs,
      0.64,
      bMCP,
      1.0,
      0,
      0,
      {
        dorsalRidge: 0.004,
        lateralCondyle: 0.003,
      },
    );
    const r2 = addLoftRing(
      new THREE.Vector3(baseX, baseY, baseZ + p1Len * 0.55),
      baseRadius * 0.94,
      baseRadius * 0.88,
      segs,
      0.7,
      bMCP,
      1.0,
      0,
      0,
      {
        volarFlattening: 0.003,
      },
    );
    const r3 = addLoftRing(
      new THREE.Vector3(baseX, baseY + 0.001, baseZ + p1Len * 0.88),
      baseRadius * 0.98,
      baseRadius * 0.92,
      segs,
      0.74,
      bMCP,
      0.7,
      bPIP,
      0.3,
      {
        lateralCondyle: 0.002,
      },
    );

    // Phalanx 2 (Intermediate): PIP knuckle swell -> mid -> DIP pre-joint
    const zPIP = baseZ + p1Len;
    const r4 = addLoftRing(
      new THREE.Vector3(baseX, baseY + 0.003, zPIP),
      baseRadius * 1.02,
      baseRadius * 0.96,
      segs,
      0.77,
      bMCP,
      0.5,
      bPIP,
      0.5,
      {
        dorsalRidge: 0.004,
        lateralCondyle: 0.003,
      },
    );
    const r5 = addLoftRing(
      new THREE.Vector3(baseX, baseY, zPIP + p2Len * 0.5),
      baseRadius * 0.88,
      baseRadius * 0.82,
      segs,
      0.82,
      bPIP,
      1.0,
      0,
      0,
      {
        volarFlattening: 0.003,
      },
    );
    const r6 = addLoftRing(
      new THREE.Vector3(baseX, baseY + 0.001, zPIP + p2Len * 0.88),
      baseRadius * 0.91,
      baseRadius * 0.85,
      segs,
      0.86,
      bPIP,
      0.7,
      bDIP,
      0.3,
      {
        lateralCondyle: 0.002,
      },
    );

    // Phalanx 3 (Distal): DIP knuckle -> nail bed & volar fleshy pulp pad
    const zDIP = zPIP + p2Len;
    const r7 = addLoftRing(
      new THREE.Vector3(baseX, baseY + 0.002, zDIP),
      baseRadius * 0.94,
      baseRadius * 0.88,
      segs,
      0.89,
      bPIP,
      0.5,
      bDIP,
      0.5,
      {
        dorsalRidge: 0.003,
        lateralCondyle: 0.002,
      },
    );
    const r8 = addLoftRing(
      new THREE.Vector3(baseX, baseY - 0.002, zDIP + p3Len * 0.45),
      baseRadius * 0.88,
      baseRadius * 0.82,
      segs,
      0.93,
      bDIP,
      1.0,
      0,
      0,
      {
        volarFlattening: 0.004,
      },
    );
    const r9 = addLoftRing(
      new THREE.Vector3(baseX, baseY - 0.004, zDIP + p3Len * 0.78),
      baseRadius * 0.78,
      baseRadius * 0.68,
      segs,
      0.97,
      bDIP,
      1.0,
      0,
      0,
      {
        volarFlattening: 0.005,
        dorsalRidge: 0.002,
      },
    );

    bridgeRings(r0, r1);
    bridgeRings(r1, r2);
    bridgeRings(r2, r3);
    bridgeRings(r3, r4);
    bridgeRings(r4, r5);
    bridgeRings(r5, r6);
    bridgeRings(r6, r7);
    bridgeRings(r7, r8);
    bridgeRings(r8, r9);

    // Anatomical rounded fingertip pad cap
    const tipIdx = addVertex(baseX, baseY - 0.006, zDIP + p3Len, 1.0, 0.5, bDIP, 1.0);
    for (let i = 0; i < segs; i++) {
      const next = (i + 1) % segs;
      const r9_curr = r9[i];
      const r9_next = r9[next];
      if (sign > 0) {
        indices.push(r9_curr, tipIdx, r9_next);
      } else {
        indices.push(r9_curr, r9_next, tipIdx);
      }
    }
  }

  // Build the 4 fingers with true anatomical length hierarchy and knuckle offsets
  buildDigit(-0.062, 0.004, 0.155, 0.245, 0.025, 5, 6, 7);
  buildDigit(-0.02, 0.008, 0.162, 0.272, 0.026, 8, 9, 10);
  buildDigit(0.023, 0.005, 0.157, 0.252, 0.025, 11, 12, 13);
  buildDigit(0.064, -0.002, 0.145, 0.192, 0.022, 14, 15, 16);

  // 3. THUMB RAY (Digit 1 — Abducted, Opposed with Full Thenar Muscle Pad)
  function buildThumb() {
    const cmcCenter = new THREE.Vector3(-0.088, -0.016, 0.038);
    const midCMCCenter = new THREE.Vector3(-0.106, -0.012, 0.068);
    const mcpCenter = new THREE.Vector3(-0.118, -0.006, 0.108);
    const midMCPIPCenter = new THREE.Vector3(-0.112, 0.004, 0.142);
    const ipCenter = new THREE.Vector3(-0.098, 0.01, 0.168);
    const pulpCenter = new THREE.Vector3(-0.084, 0.012, 0.198);
    const tipCenter = new THREE.Vector3(-0.072, 0.014, 0.218);

    const r0 = addLoftRing(cmcCenter, 0.036, 0.032, segs, 0.3, 2, 0.8, 1, 0.2, {
      volarFlattening: 0.004,
    });
    const r1 = addLoftRing(midCMCCenter, 0.034, 0.03, segs, 0.42, 2, 0.9, 3, 0.1);
    const r2 = addLoftRing(mcpCenter, 0.032, 0.028, segs, 0.55, 3, 0.8, 2, 0.2, {
      dorsalRidge: 0.003,
      lateralCondyle: 0.002,
    });
    const r3 = addLoftRing(midMCPIPCenter, 0.03, 0.026, segs, 0.68, 3, 0.8, 4, 0.2);
    const r4 = addLoftRing(ipCenter, 0.029, 0.025, segs, 0.8, 4, 0.7, 3, 0.3, {
      dorsalRidge: 0.003,
      lateralCondyle: 0.002,
    });
    const r5 = addLoftRing(pulpCenter, 0.027, 0.023, segs, 0.92, 4, 1.0, 0, 0, {
      volarFlattening: 0.004,
      dorsalRidge: 0.002,
    });

    bridgeRings(r0, r1);
    bridgeRings(r1, r2);
    bridgeRings(r2, r3);
    bridgeRings(r3, r4);
    bridgeRings(r4, r5);

    const tipIdx = addVertex(tipCenter.x, tipCenter.y, tipCenter.z, 1.0, 0.5, 4, 1.0);
    for (let i = 0; i < segs; i++) {
      const next = (i + 1) % segs;
      const r5_curr = r5[i];
      const r5_next = r5[next];
      if (sign > 0) {
        indices.push(r5_curr, tipIdx, r5_next);
      } else {
        indices.push(r5_curr, r5_next, tipIdx);
      }
    }
  }

  buildThumb();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  return geo;
}

/**
 * Creates the standard 17-bone anatomical skeleton for the hand.
 */
export function createHandSkeleton(isRightHand = true) {
  const sign = isRightHand ? 1 : -1;
  const bones = [];

  // Bone 0: Wrist (Root)
  const wrist = new THREE.Bone();
  wrist.name = isRightHand ? "Hand_R_Wrist" : "Hand_L_Wrist";
  wrist.position.set(0, 0, -0.05);
  bones.push(wrist);

  // Bone 1: Palm
  const palm = new THREE.Bone();
  palm.name = isRightHand ? "Hand_R_Palm" : "Hand_L_Palm";
  palm.position.set(0, 0, 0.08);
  wrist.add(palm);
  bones.push(palm);

  // Thumb: Bones 2, 3, 4
  const thumbCMC = new THREE.Bone();
  thumbCMC.name = isRightHand ? "Thumb_R_CMC" : "Thumb_L_CMC";
  thumbCMC.position.set(-0.085 * sign, -0.015, -0.04);
  palm.add(thumbCMC);
  bones.push(thumbCMC);

  const thumbMCP = new THREE.Bone();
  thumbMCP.name = isRightHand ? "Thumb_R_MCP" : "Thumb_L_MCP";
  thumbMCP.position.set(-0.025 * sign, 0.005, 0.055);
  thumbCMC.add(thumbMCP);
  bones.push(thumbMCP);

  const thumbIP = new THREE.Bone();
  thumbIP.name = isRightHand ? "Thumb_R_IP" : "Thumb_L_IP";
  thumbIP.position.set(0.015 * sign, 0.015, 0.055);
  thumbMCP.add(thumbIP);
  bones.push(thumbIP);

  // Index: Bones 5, 6, 7
  const indexMCP = new THREE.Bone();
  indexMCP.name = isRightHand ? "Index_R_MCP" : "Index_L_MCP";
  indexMCP.position.set(-0.062 * sign, 0.003, 0.062);
  palm.add(indexMCP);
  bones.push(indexMCP);

  const indexPIP = new THREE.Bone();
  indexPIP.name = isRightHand ? "Index_R_PIP" : "Index_L_PIP";
  indexPIP.position.set(0, 0, 0.095);
  indexMCP.add(indexPIP);
  bones.push(indexPIP);

  const indexDIP = new THREE.Bone();
  indexDIP.name = isRightHand ? "Index_R_DIP" : "Index_L_DIP";
  indexDIP.position.set(0, 0, 0.075);
  indexPIP.add(indexDIP);
  bones.push(indexDIP);

  // Middle: Bones 8, 9, 10
  const middleMCP = new THREE.Bone();
  middleMCP.name = isRightHand ? "Middle_R_MCP" : "Middle_L_MCP";
  middleMCP.position.set(-0.02 * sign, 0.006, 0.068);
  palm.add(middleMCP);
  bones.push(middleMCP);

  const middlePIP = new THREE.Bone();
  middlePIP.name = isRightHand ? "Middle_R_PIP" : "Middle_L_PIP";
  middlePIP.position.set(0, 0, 0.105);
  middleMCP.add(middlePIP);
  bones.push(middlePIP);

  const middleDIP = new THREE.Bone();
  middleDIP.name = isRightHand ? "Middle_R_DIP" : "Middle_L_DIP";
  middleDIP.position.set(0, 0, 0.085);
  middlePIP.add(middleDIP);
  bones.push(middleDIP);

  // Ring: Bones 11, 12, 13
  const ringMCP = new THREE.Bone();
  ringMCP.name = isRightHand ? "Ring_R_MCP" : "Ring_L_MCP";
  ringMCP.position.set(0.023 * sign, 0.004, 0.064);
  palm.add(ringMCP);
  bones.push(ringMCP);

  const ringPIP = new THREE.Bone();
  ringPIP.name = isRightHand ? "Ring_R_PIP" : "Ring_L_PIP";
  ringPIP.position.set(0, 0, 0.098);
  ringMCP.add(ringPIP);
  bones.push(ringPIP);

  const ringDIP = new THREE.Bone();
  ringDIP.name = isRightHand ? "Ring_R_DIP" : "Ring_L_DIP";
  ringDIP.position.set(0, 0, 0.078);
  ringPIP.add(ringDIP);
  bones.push(ringDIP);

  // Pinky: Bones 14, 15, 16
  const pinkyMCP = new THREE.Bone();
  pinkyMCP.name = isRightHand ? "Pinky_R_MCP" : "Pinky_L_MCP";
  pinkyMCP.position.set(0.063 * sign, -0.002, 0.054);
  palm.add(pinkyMCP);
  bones.push(pinkyMCP);

  const pinkyPIP = new THREE.Bone();
  pinkyPIP.name = isRightHand ? "Pinky_R_PIP" : "Pinky_L_PIP";
  pinkyPIP.position.set(0, 0, 0.075);
  pinkyMCP.add(pinkyPIP);
  bones.push(pinkyPIP);

  const pinkyDIP = new THREE.Bone();
  pinkyDIP.name = isRightHand ? "Pinky_R_DIP" : "Pinky_L_DIP";
  pinkyDIP.position.set(0, 0, 0.058);
  pinkyPIP.add(pinkyDIP);
  bones.push(pinkyDIP);

  const skeleton = new THREE.Skeleton(bones);
  return { skeleton, bones, wrist };
}

/**
 * Creates a complete SkinnedMesh for a hand and binds its skeleton.
 */
export function createRiggedHand(isRightHand = true, material = null) {
  const geo = buildAnatomicalHandGeometry(isRightHand);
  const { skeleton, bones, wrist } = createHandSkeleton(isRightHand);

  const mat =
    material ||
    new THREE.MeshStandardMaterial({
      color: 0x1f1813,
      roughness: 0.62,
      metalness: 0.12,
    });

  const skinnedMesh = new THREE.SkinnedMesh(geo, mat);
  skinnedMesh.add(wrist);
  skinnedMesh.bind(skeleton);
  skinnedMesh.castShadow = true;
  skinnedMesh.receiveShadow = true;

  return { skinnedMesh, skeleton, bones, wrist };
}

// Generate and export GLB binary assets to public/assets/models/
async function exportGLB(mesh, filename) {
  const exporter = new GLTFExporter();
  return new Promise((resolve, reject) => {
    exporter.parse(
      mesh,
      (gltf) => {
        const filePath = path.join(outputDir, filename);
        if (gltf instanceof ArrayBuffer) {
          fs.writeFileSync(filePath, Buffer.from(gltf));
        } else {
          fs.writeFileSync(filePath, JSON.stringify(gltf, null, 2));
        }
        console.log(`Saved 3D model asset: ${filePath} (${fs.statSync(filePath).size} bytes)`);
        resolve(filePath);
      },
      (error) => {
        console.error("Error exporting GLB:", error);
        reject(error);
      },
      { binary: true },
    );
  });
}

// Main execution in Node
async function main() {
  const rightHand = createRiggedHand(true);
  const leftHand = createRiggedHand(false);

  console.log("Right hand vertices:", rightHand.skinnedMesh.geometry.attributes.position.count);
  console.log("Right hand faces:", rightHand.skinnedMesh.geometry.index.count / 3);
  console.log("Right hand bones:", rightHand.bones.length);

  await exportGLB(rightHand.skinnedMesh, "hand-right.glb");
  await exportGLB(leftHand.skinnedMesh, "hand-left.glb");

  console.log("All anatomical 3D hand assets successfully generated and exported!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
