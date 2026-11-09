import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Anatomical Rigged Human Hand System for IKKA Card Table
 *
 * Supports both:
 * 1. Realistic LibHand 3D models (Marin Šarić, CC BY 3.0) with original mesh & textures.
 * 2. Synchronous anatomical fallback hand geometry & 17-bone rig for unit testing and offline fallbacks.
 *
 * Implements continuous reversible interpolation between Rest, Grip, and Present poses.
 */

export interface HandRig {
  skinnedMesh: THREE.SkinnedMesh;
  skeleton: THREE.Skeleton;
  bones: THREE.Bone[];
  wrist: THREE.Bone;
  isRight: boolean;
  group?: THREE.Group;
  isLibHand?: boolean;
  boneMap?: Map<string, THREE.Bone>;
  restQuats?: Map<string, THREE.Quaternion>;
}

interface BonePose {
  rot: [number, number, number];
}

interface FullHandPose {
  wrist: BonePose;
  thumbCMC: BonePose;
  thumbMCP: BonePose;
  thumbIP: BonePose;
  indexMCP: BonePose;
  indexPIP: BonePose;
  indexDIP: BonePose;
  middleMCP: BonePose;
  middlePIP: BonePose;
  middleDIP: BonePose;
  ringMCP: BonePose;
  ringPIP: BonePose;
  ringDIP: BonePose;
  pinkyMCP: BonePose;
  pinkyPIP: BonePose;
  pinkyDIP: BonePose;
}

// 1. Rest Pose: Hand resting relaxed on felt tabletop beside the card
const REST_POSE: FullHandPose = {
  wrist: { rot: [0, 0, 0] },
  thumbCMC: { rot: [0.08, 0.12, -0.06] },
  thumbMCP: { rot: [0.12, 0, 0.04] },
  thumbIP: { rot: [0.1, 0, 0] },
  indexMCP: { rot: [0.16, 0, -0.02] },
  indexPIP: { rot: [0.22, 0, 0] },
  indexDIP: { rot: [0.12, 0, 0] },
  middleMCP: { rot: [0.18, 0, 0] },
  middlePIP: { rot: [0.24, 0, 0] },
  middleDIP: { rot: [0.14, 0, 0] },
  ringMCP: { rot: [0.2, 0, 0.02] },
  ringPIP: { rot: [0.26, 0, 0] },
  ringDIP: { rot: [0.14, 0, 0] },
  pinkyMCP: { rot: [0.22, 0, 0.05] },
  pinkyPIP: { rot: [0.28, 0, 0] },
  pinkyDIP: { rot: [0.16, 0, 0] },
};

// 2. Grip Pose: Opposed thumb on front card face, curved fingers supporting underside
const GRIP_POSE: FullHandPose = {
  wrist: { rot: [0.08, 0.04, -0.02] },
  thumbCMC: { rot: [0.26, 0.36, -0.18] },
  thumbMCP: { rot: [0.38, -0.08, 0.12] },
  thumbIP: { rot: [0.28, 0, 0.08] },
  indexMCP: { rot: [0.44, 0, -0.04] },
  indexPIP: { rot: [0.74, 0, 0] },
  indexDIP: { rot: [0.36, 0, 0] },
  middleMCP: { rot: [0.46, 0, 0] },
  middlePIP: { rot: [0.78, 0, 0] },
  middleDIP: { rot: [0.38, 0, 0] },
  ringMCP: { rot: [0.52, 0, 0.04] },
  ringPIP: { rot: [0.82, 0, 0] },
  ringDIP: { rot: [0.4, 0, 0] },
  pinkyMCP: { rot: [0.58, 0, 0.08] },
  pinkyPIP: { rot: [0.86, 0, 0] },
  pinkyDIP: { rot: [0.42, 0, 0] },
};

// 3. Present Pose: Hand elevated and wrist extended, presenting card toward camera lens
const PRESENT_POSE: FullHandPose = {
  wrist: { rot: [-0.36, 0.14, 0.08] },
  thumbCMC: { rot: [0.28, 0.34, -0.16] },
  thumbMCP: { rot: [0.4, -0.06, 0.1] },
  thumbIP: { rot: [0.3, 0, 0.06] },
  indexMCP: { rot: [0.42, 0, -0.04] },
  indexPIP: { rot: [0.72, 0, 0] },
  indexDIP: { rot: [0.34, 0, 0] },
  middleMCP: { rot: [0.44, 0, 0] },
  middlePIP: { rot: [0.76, 0, 0] },
  middleDIP: { rot: [0.36, 0, 0] },
  ringMCP: { rot: [0.5, 0, 0.04] },
  ringPIP: { rot: [0.8, 0, 0] },
  ringDIP: { rot: [0.38, 0, 0] },
  pinkyMCP: { rot: [0.56, 0, 0.08] },
  pinkyPIP: { rot: [0.84, 0, 0] },
  pinkyDIP: { rot: [0.4, 0, 0] },
};

/**
 * Builds anatomical hand BufferGeometry with lofted cross sections and 17-bone skinning weights.
 */
export function buildAnatomicalHandGeometry(isRightHand = true): THREE.BufferGeometry {
  const sign = isRightHand ? 1 : -1;

  const positions: number[] = [];
  const uvs: number[] = [];
  const skinIndices: number[] = [];
  const skinWeights: number[] = [];
  const indices: number[] = [];

  // Helper to add a vertex
  function addVertex(
    x: number,
    y: number,
    z: number,
    u: number,
    v: number,
    b0: number,
    w0: number,
    b1 = 0,
    w1 = 0,
  ): number {
    const idx = positions.length / 3;
    positions.push(x * sign, y, z);
    uvs.push(u, v);
    skinIndices.push(b0, b1, 0, 0);
    skinWeights.push(w0, w1, 0, 0);
    return idx;
  }

  // Helper to add an anatomically profiled cross-section ring
  function addLoftRing(
    center: THREE.Vector3,
    radiusX: number,
    radiusY: number,
    segments = 20,
    uCoord = 0,
    b0 = 0,
    w0 = 1,
    b1 = 0,
    w1 = 0,
    options: { dorsalRidge?: number; volarFlattening?: number; lateralCondyle?: number } = {},
  ): number[] {
    const { dorsalRidge = 0, volarFlattening = 0, lateralCondyle = 0 } = options;
    const ringIndices: number[] = [];
    for (let i = 0; i < segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      let rx = radiusX;
      const ry = radiusY;

      if (lateralCondyle > 0) {
        rx += lateralCondyle * Math.abs(cosT);
      }

      const vx = center.x + cosT * rx;
      let vy = center.y + sinT * ry;
      const vz = center.z;

      if (dorsalRidge > 0 && sinT > 0.2) {
        vy += dorsalRidge * Math.pow(sinT, 2);
      }

      if (volarFlattening > 0 && sinT < -0.1) {
        vy -= volarFlattening * Math.pow(Math.abs(sinT), 1.5);
      }

      const vCoord = i / segments;
      const idx = addVertex(vx, vy, vz, uCoord, vCoord, b0, w0, b1, w1);
      ringIndices.push(idx);
    }
    return ringIndices;
  }

  // Helper to bridge consecutive rings
  function bridgeRings(ringA: number[], ringB: number[]) {
    const n = ringA.length;
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      const a0 = ringA[i]!;
      const a1 = ringA[next]!;
      const b0 = ringB[i]!;
      const b1 = ringB[next]!;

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
  function buildDigit(
    baseX: number,
    baseY: number,
    baseZ: number,
    length: number,
    baseRadius: number,
    bMCP: number,
    bPIP: number,
    bDIP: number,
  ) {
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

    const tipIdx = addVertex(baseX, baseY - 0.006, zDIP + p3Len, 1.0, 0.5, bDIP, 1.0);
    for (let i = 0; i < segs; i++) {
      const next = (i + 1) % segs;
      const r9_curr = r9[i]!;
      const r9_next = r9[next]!;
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

  // 3. THUMB RAY (Digit 1 - Abducted & Opposed)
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
      const r5_curr = r5[i]!;
      const r5_next = r5[next]!;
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
 * Creates 17-bone anatomical skeleton hierarchy for hand.
 */
export function createHandSkeleton(isRightHand = true): {
  skeleton: THREE.Skeleton;
  bones: THREE.Bone[];
  wrist: THREE.Bone;
} {
  const sign = isRightHand ? 1 : -1;
  const bones: THREE.Bone[] = [];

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
 * Creates a complete SkinnedMesh for an anatomical hand.
 */
export function createRiggedHand(isRightHand = true, material?: THREE.Material): HandRig {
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
  skinnedMesh.frustumCulled = false;
  skinnedMesh.scale.setScalar(1.4);

  return {
    skinnedMesh,
    skeleton,
    bones,
    wrist,
    isRight: isRightHand,
  };
}

// Bone index map:
// 0: wrist, 1: palm
// 2: thumbCMC, 3: thumbMCP, 4: thumbIP
// 5: indexMCP, 6: indexPIP, 7: indexDIP
// 8: middleMCP, 9: middlePIP, 10: middleDIP
// 11: ringMCP, 12: ringPIP, 13: ringDIP
// 14: pinkyMCP, 15: pinkyPIP, 16: pinkyDIP

function lerpBone(bone: THREE.Bone, poseA: BonePose, poseB: BonePose, t: number, sign: number) {
  bone.rotation.x = THREE.MathUtils.lerp(poseA.rot[0], poseB.rot[0], t);
  bone.rotation.y = THREE.MathUtils.lerp(poseA.rot[1], poseB.rot[1], t) * sign;
  bone.rotation.z = THREE.MathUtils.lerp(poseA.rot[2], poseB.rot[2], t) * sign;
}

/**
 * Loads the realistic rigged LibHand 3D model (Marin Šarić, CC BY 3.0)
 * Sized and calibrated for first-person tabletop manipulation.
 */
export async function loadLibHandRig(
  isRightHand = true,
  loader?: InstanceType<typeof GLTFLoader>,
): Promise<HandRig> {
  const gltfLoader = loader || new GLTFLoader();
  const url = isRightHand ? "/assets/models/libhand_right.glb" : "/assets/models/libhand_left.glb";

  const gltf = await gltfLoader.loadAsync(url);
  let foundMesh: THREE.SkinnedMesh | null = null;
  gltf.scene.traverse((obj) => {
    if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
      foundMesh = obj as THREE.SkinnedMesh;
    }
  });

  if (!foundMesh) {
    throw new Error(`Failed to find SkinnedMesh in LibHand model: ${url}`);
  }

  const skinnedMesh: THREE.SkinnedMesh = foundMesh;

  skinnedMesh.castShadow = true;
  skinnedMesh.receiveShadow = true;
  skinnedMesh.frustumCulled = false;

  if (skinnedMesh.material instanceof THREE.MeshStandardMaterial) {
    skinnedMesh.material.roughness = 0.58;
    skinnedMesh.material.metalness = 0.04;
    skinnedMesh.material.envMapIntensity = 0.85;
  }

  const bones: THREE.Bone[] = skinnedMesh.skeleton.bones;
  const boneMap = new Map<string, THREE.Bone>();
  const restQuats = new Map<string, THREE.Quaternion>();

  bones.forEach((b: THREE.Bone) => {
    boneMap.set(b.name, b);
    restQuats.set(b.name, b.quaternion.clone());
  });

  const carpals = (boneMap.get("carpals") || boneMap.get("root") || bones[0])!;
  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  // Pivot centering: create an outer pivot group whose origin (0, 0, 0) is carpals
  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);

  // Offset scene so carpals is exactly at (0, 0, 0) of the pivotGroup
  gltf.scene.position.sub(wristOffset);

  // Scale LibHand model (4.34m model units -> 0.35m large human hand scale)
  pivotGroup.scale.setScalar(0.08);

  // Base orientation:
  // Base orientation:
  // Calibrated so thumbs rest on front face of the card (+Z) and fingers wrap behind the card (-Z)
  // Right hand: palm faces inward (-X), fingers wrap behind (-Z), thumb opposes onto front face (+Z)
  // Left hand: symmetrical mirrored orientation
  if (isRightHand) {
    orientGroup.rotation.set(2.73, 0.23, 0.97);
  } else {
    orientGroup.rotation.set(-0.42, -0.32, -1.79);
  }

  return {
    group: pivotGroup,
    skinnedMesh,
    skeleton: skinnedMesh.skeleton,
    bones,
    wrist: carpals,
    isRight: isRightHand,
    isLibHand: true,
    boneMap,
    restQuats,
  };
}

/**
 * Articulates LibHand 22-bone armature through Rest, Grip, and Present poses
 */
export function applyLibHandPose(hand: HandRig, progress: number) {
  if (!hand.boneMap || !hand.restQuats) return;

  const p = Math.max(0, Math.min(1, progress));
  const sign = hand.isRight ? 1 : -1;

  // Finger curl factor:
  // p = 0.0: relaxed rest curl (0.12)
  // p = 0.35: full card grip (0.85)
  // p = 1.0: firm presentation grip (0.82)
  let curl: number;
  if (p < 0.35) {
    curl = THREE.MathUtils.lerp(0.12, 0.85, p / 0.35);
  } else {
    curl = THREE.MathUtils.lerp(0.85, 0.82, (p - 0.35) / 0.65);
  }

  // Articulate digits 2 to 5 (Index, Middle, Ring, Pinky)
  // Negative angle around local X curls fingers inward toward palm (volar flexion)
  const curlDigit = (digitNum: number, multiplier: number) => {
    for (let j = 1; j <= 3; j++) {
      const boneName = `finger${digitNum}joint${j}`;
      const bone = hand.boneMap!.get(boneName);
      const restQ = hand.restQuats!.get(boneName);
      if (bone && restQ) {
        const jointWeight = j === 1 ? 0.72 : j === 2 ? 0.92 : 0.6;
        const bendQ = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0, 0),
          -curl * multiplier * jointWeight,
        );
        bone.quaternion.copy(restQ).multiply(bendQ);
      }
    }
  };

  curlDigit(2, 0.95); // Index
  curlDigit(3, 1.0); // Middle
  curlDigit(4, 0.98); // Ring
  curlDigit(5, 0.92); // Pinky

  // Thumb (finger 1): opposition & press onto card front face
  const t1 = hand.boneMap.get("finger1joint1");
  const t2 = hand.boneMap.get("finger1joint2");
  const t3 = hand.boneMap.get("finger1joint3");

  const restT1 = hand.restQuats.get("finger1joint1");
  const restT2 = hand.restQuats.get("finger1joint2");
  const restT3 = hand.restQuats.get("finger1joint3");

  if (t1 && restT1) {
    const opposeQ = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 0, 1),
      curl * 0.65 * sign,
    );
    t1.quaternion.copy(restT1).multiply(opposeQ);
  }
  if (t2 && restT2) {
    const bendQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -curl * 0.48);
    t2.quaternion.copy(restT2).multiply(bendQ);
  }
  if (t3 && restT3) {
    const bendQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -curl * 0.35);
    t3.quaternion.copy(restT3).multiply(bendQ);
  }
}

/**
 * Continuously and reversibly applies hand pose based on lift progress (0 = rest, 0.35 = grip, 1.0 = present)
 */
export function applyHandPose(hand: HandRig, progress: number) {
  if (hand.isLibHand) {
    applyLibHandPose(hand, progress);
    return;
  }

  const sign = hand.isRight ? 1 : -1;
  const p = Math.max(0, Math.min(1, progress));

  let poseA: FullHandPose;
  let poseB: FullHandPose;
  let t: number;

  if (p < 0.35) {
    poseA = REST_POSE;
    poseB = GRIP_POSE;
    t = p / 0.35;
  } else {
    poseA = GRIP_POSE;
    poseB = PRESENT_POSE;
    t = (p - 0.35) / 0.65;
  }

  const b = hand.bones;
  const safeLerp = (idx: number, pA: BonePose, pB: BonePose) => {
    const bone = b[idx];
    if (bone) {
      lerpBone(bone, pA, pB, t, sign);
    }
  };

  safeLerp(0, poseA.wrist, poseB.wrist);
  safeLerp(2, poseA.thumbCMC, poseB.thumbCMC);
  safeLerp(3, poseA.thumbMCP, poseB.thumbMCP);
  safeLerp(4, poseA.thumbIP, poseB.thumbIP);

  safeLerp(5, poseA.indexMCP, poseB.indexMCP);
  safeLerp(6, poseA.indexPIP, poseB.indexPIP);
  safeLerp(7, poseA.indexDIP, poseB.indexDIP);

  safeLerp(8, poseA.middleMCP, poseB.middleMCP);
  safeLerp(9, poseA.middlePIP, poseB.middlePIP);
  safeLerp(10, poseA.middleDIP, poseB.middleDIP);

  safeLerp(11, poseA.ringMCP, poseB.ringMCP);
  safeLerp(12, poseA.ringPIP, poseB.ringPIP);
  safeLerp(13, poseA.ringDIP, poseB.ringDIP);

  safeLerp(14, poseA.pinkyMCP, poseB.pinkyMCP);
  safeLerp(15, poseA.pinkyPIP, poseB.pinkyPIP);
  safeLerp(16, poseA.pinkyDIP, poseB.pinkyDIP);
}
