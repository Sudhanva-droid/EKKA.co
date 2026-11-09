import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ContactForm } from "@/components/ikka/contact-form";
import { projects, services, processSteps } from "@/lib/ikka-data";
import { Spade } from "@/components/ikka/site";
import { CHAPTER_CARDS_DATA } from "./card-textures";

// Feature detection for WebGL
function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

// Procedural card textures with ultra-high contrast (18:1 ratio) on crisp linen stock
function createCardFrontTexture(
  THREE: typeof import("three"),
  rank: string,
  suit: string,
  label: string,
  sub: string,
): import("three").CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext("2d")!;

  // Background: crisp luminous off-white fine linen stock
  ctx.fillStyle = "#fffdfa";
  ctx.fillRect(0, 0, 1024, 1536);

  // Subtle tactile linen weave (ultra-low opacity to guarantee accessible contrast)
  ctx.fillStyle = "rgba(180, 155, 125, 0.035)";
  for (let i = 0; i < 1024; i += 8) {
    ctx.fillRect(i, 0, 1, 1536);
  }
  for (let j = 0; j < 1536; j += 8) {
    ctx.fillRect(0, j, 1024, 1);
  }

  // Outer gold hairline border
  ctx.strokeStyle = "#c8b394";
  ctx.lineWidth = 6;
  ctx.strokeRect(32, 32, 960, 1472);

  // Inner restrained terracotta hairline border
  ctx.strokeStyle = "rgba(184, 76, 24, 0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, 920, 1432);

  // Corner indices (Top-left): Deep ink black (#0c0805)
  ctx.fillStyle = "#0c0805";
  ctx.font = "bold 96px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(rank, 90, 180);
  ctx.font = "82px serif";
  ctx.fillText(suit, 90, 275);

  // Inverted corner index (Bottom-right)
  ctx.save();
  ctx.translate(934, 1356);
  ctx.rotate(Math.PI);
  ctx.fillText(rank, 0, 0);
  ctx.fillText(suit, 0, 95);
  ctx.restore();

  // Central Spade emblem
  ctx.fillStyle = "#0c0805";
  ctx.font = "240px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(suit, 512, 690);

  // Strong chapter label
  ctx.font = "bold 52px Inter, sans-serif";
  ctx.fillStyle = "#0c0805";
  ctx.fillText(label, 512, 930);

  // Concise subtitle
  ctx.font = "500 36px Inter, sans-serif";
  ctx.fillStyle = "#423225";
  ctx.fillText(sub, 512, 1010);

  // Restrained studio signature
  ctx.font = "bold 30px Inter, sans-serif";
  ctx.fillStyle = "#b84c18";
  ctx.fillText("IKKA · THE SALON", 512, 1260);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCardBackTexture(THREE: typeof import("three")): import("three").CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext("2d")!;

  // Deep felt terracotta/charcoal
  ctx.fillStyle = "#22130a";
  ctx.fillRect(0, 0, 1024, 1536);

  // Outer gold rim
  ctx.strokeStyle = "#c4551b";
  ctx.lineWidth = 14;
  ctx.strokeRect(32, 32, 960, 1472);

  // Diagonal card grid
  ctx.strokeStyle = "rgba(219, 202, 169, 0.22)";
  ctx.lineWidth = 3;
  for (let x = -500; x < 1600; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 900, 1536);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 900, 0);
    ctx.lineTo(x, 1536);
    ctx.stroke();
  }

  // Center medallion
  ctx.fillStyle = "#180e07";
  ctx.beginPath();
  ctx.arc(512, 768, 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#df6f30";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Spade icon
  ctx.fillStyle = "#df6f30";
  ctx.font = "150px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("♠", 512, 768);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Procedural human hand skin texture with natural undertones, nail beds, and capillary gradients
function createHandSkinTexture(THREE: typeof import("three")): import("three").CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Base human dermal tone: warm peach-tan
  ctx.fillStyle = "#dcb094";
  ctx.fillRect(0, 0, 512, 512);

  // 2. Volar palm contact zone: paler with soft pink undertone
  const palmGrad = ctx.createRadialGradient(256, 380, 20, 256, 380, 180);
  palmGrad.addColorStop(0, "rgba(238, 218, 202, 0.65)");
  palmGrad.addColorStop(1, "rgba(220, 176, 148, 0)");
  ctx.fillStyle = palmGrad;
  ctx.fillRect(0, 250, 512, 260);

  // 3. Dorsal knuckle warmth & fingertip capillary erythema
  const knuckleGrad = ctx.createLinearGradient(0, 0, 512, 0);
  knuckleGrad.addColorStop(0, "rgba(220, 176, 148, 0)");
  knuckleGrad.addColorStop(0.65, "rgba(225, 148, 128, 0.25)");
  knuckleGrad.addColorStop(0.85, "rgba(230, 154, 134, 0.35)");
  knuckleGrad.addColorStop(1.0, "rgba(235, 160, 140, 0.45)");
  ctx.fillStyle = knuckleGrad;
  ctx.fillRect(0, 60, 512, 120);

  // 4. Distinct fingernails: translucent keratin plate with ivory lunula crescent
  ctx.fillStyle = "#faede1";
  ctx.beginPath();
  ctx.roundRect(465, 95, 42, 45, [4, 8, 8, 4]);
  ctx.fill();

  ctx.fillStyle = "rgba(215, 125, 110, 0.35)";
  ctx.beginPath();
  ctx.roundRect(470, 102, 30, 32, 4);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(472, 118, 6, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff8f0";
  ctx.fillRect(502, 98, 4, 39);

  // 5. Fine epidermal micro-grooves
  ctx.fillStyle = "rgba(100, 70, 50, 0.02)";
  for (let i = 0; i < 512; i += 4) {
    ctx.fillRect(i, 0, 1, 512);
  }
  for (let j = 0; j < 512; j += 4) {
    ctx.fillRect(0, j, 512, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Four scroll chapters:
// 1. Who we are (0.00 - 0.25)
// 2. What we do (0.25 - 0.50)
// 3. Our work   (0.50 - 0.75)
// 4. Contact us (0.75 - 1.00)
const PHASE_BOUNDARIES = {
  whoWeAre: 0.25,
  whatWeDo: 0.5,
  ourWork: 0.75,
} as const;

function getPhaseForProgress(p: number): number {
  if (p < PHASE_BOUNDARIES.whoWeAre) return 0;
  if (p < PHASE_BOUNDARIES.whatWeDo) return 1;
  if (p < PHASE_BOUNDARIES.ourWork) return 2;
  return 3;
}

// Smooth bell curve with reading plateau for comfortable reading during each chapter
function computeChapterLift(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped < 0.22) {
    return Math.sin((clamped / 0.22) * (Math.PI / 2));
  } else if (clamped <= 0.78) {
    return 1.0;
  } else {
    return Math.cos(((clamped - 0.78) / 0.22) * (Math.PI / 2));
  }
}

export function CardTableExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activePhase, setActivePhase] = useState<number>(0);
  const [chapterLift, setChapterLift] = useState<number>(1.0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      if (document.documentElement.dataset["ikkaTheme"] === "light") return "light";
      if (document.documentElement.dataset["ikkaTheme"] === "dark") return "dark";
    }
    return "dark";
  });

  useEffect(() => {
    setIsMounted(true);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(media.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    media.addEventListener("change", handleMotionChange);

    const supported = isWebGLAvailable();
    setWebglSupported(supported);

    if (!supported || media.matches) {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("ikka:scene-ready"));
      }
    }

    return () => {
      media.removeEventListener("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!isMounted || isReducedMotion || !webglSupported) return;
    if (!wrapperRef.current || !canvasMountRef.current) return;

    let cancelled = false;
    let renderer: import("three").WebGLRenderer | null = null;
    let animFrameId: number | null = null;
    let scrollTriggerInstance: { kill: () => void; refresh?: () => void } | null = null;
    let isRenderingLoopRunning = false;
    let isIntersectingViewport = true;
    let isDocVisible = typeof document !== "undefined" ? !document.hidden : true;
    let resizeHandler: (() => void) | null = null;
    let visibilityHandler: (() => void) | null = null;
    let pointerMoveHandler: ((e: MouseEvent) => void) | null = null;
    let pointerLeaveHandler: (() => void) | null = null;
    let intersectionObserverInstance: IntersectionObserver | null = null;

    // Collection of Three.js objects to dispose on unmount
    const disposables: Array<{ dispose: () => void }> = [];

    // Load Three.js, GSAP, Anatomical Hand module, and Card Textures dynamically on client
    void Promise.all([
      import("three"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("./card-table-hand"),
      import("./card-textures"),
    ])
      .then(
        ([
          { ...THREE },
          { gsap },
          { ScrollTrigger },
          { createRiggedHand, applyHandPose, loadLibHandRig },
          { createPhysicalCardFrontTexture, createPhysicalCardBackTexture, CHAPTER_CARDS_DATA },
        ]) => {
          if (cancelled || !wrapperRef.current || !canvasMountRef.current) return;

          gsap.registerPlugin(ScrollTrigger);

          const mount = canvasMountRef.current;
          const width = mount.clientWidth || window.innerWidth;
          const height = mount.clientHeight || window.innerHeight;

          // 1. Scene setup: Clean linear fog that leaves the table and participants 100% visible
          const scene = new THREE.Scene();
          scene.fog = new THREE.Fog(0x18100c, 9.0, 24.0);

          // 2. Camera setup: Seated eye level from the visitor's place at the table (South)
          // Positioned at (0, 1.25, 3.15).
          const initialFov = width < 768 ? 48 : 42;
          const camera = new THREE.PerspectiveCamera(initialFov, width / height, 0.1, 100);
          camera.position.set(0, 1.25, 3.15);
          const camTarget = new THREE.Vector3(0, 0.42, 1.2);
          camera.lookAt(camTarget);

          // 3. Renderer setup with rich exposure
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          });
          renderer.setSize(width, height);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.38;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFShadowMap;

          renderer.domElement.style.width = "100%";
          renderer.domElement.style.height = "100%";
          renderer.domElement.style.display = "block";
          mount.appendChild(renderer.domElement);

          // 4. Lighting setup (Warm, luminous salon illumination — prevents crushed shadows)
          // Warm ambient light illuminates shadow areas on suits, hands, felt, and chairs
          const ambientLight = new THREE.AmbientLight(0x523d30, 2.2);
          scene.add(ambientLight);

          // Table overhead key light
          const spotLight = new THREE.SpotLight(0xfff2e0, 3.8);
          spotLight.position.set(0, 6.0, 0.6);
          spotLight.angle = 0.85;
          spotLight.penumbra = 0.8;
          spotLight.decay = 1.1;
          spotLight.castShadow = true;
          spotLight.shadow.mapSize.width = 1024;
          spotLight.shadow.mapSize.height = 1024;
          spotLight.shadow.bias = -0.0001;
          scene.add(spotLight);
          scene.add(spotLight.target);
          spotLight.target.position.set(0, 0.15, 0.6);

          // North Strategy Lead backlight / shoulder rim light
          const northRimLight = new THREE.DirectionalLight(0xf2b58d, 2.2);
          northRimLight.position.set(0, 3.6, -5.5);
          scene.add(northRimLight);

          // West Visual Director rim light
          const westRimLight = new THREE.DirectionalLight(0xe8aa80, 1.6);
          westRimLight.position.set(-5.5, 3.0, 0);
          scene.add(westRimLight);

          // East Web Architect rim light
          const eastRimLight = new THREE.DirectionalLight(0xe8aa80, 1.6);
          eastRimLight.position.set(5.5, 3.0, 0);
          scene.add(eastRimLight);

          // First-person hands and active card key fill light
          const handsLight = new THREE.DirectionalLight(0xfff2e5, 1.8);
          handsLight.position.set(0, 2.4, 4.0);
          scene.add(handsLight);

          // Dedicated tabletop centerpiece point light for the central Ace emblem
          const aceCenterLight = new THREE.PointLight(0xffbe7a, 2.2, 4.0, 1.2);
          aceCenterLight.position.set(0, 0.8, 0.2);
          scene.add(aceCenterLight);

          // 5. Table geometry with warm mahogany cigar felt
          const tableGroup = new THREE.Group();

          const feltGeo = new THREE.CylinderGeometry(3.2, 3.2, 0.22, 48);
          disposables.push(feltGeo);
          const feltMat = new THREE.MeshStandardMaterial({
            color: 0x3d2618,
            roughness: 0.75,
            metalness: 0.04,
          });
          disposables.push(feltMat);
          const feltMesh = new THREE.Mesh(feltGeo, feltMat);
          feltMesh.position.y = 0;
          feltMesh.receiveShadow = true;
          tableGroup.add(feltMesh);

          const railGeo = new THREE.TorusGeometry(3.25, 0.16, 16, 48);
          disposables.push(railGeo);
          const railMat = new THREE.MeshStandardMaterial({
            color: 0x1a0f08,
            roughness: 0.5,
            metalness: 0.15,
          });
          disposables.push(railMat);
          const railMesh = new THREE.Mesh(railGeo, railMat);
          railMesh.rotation.x = Math.PI / 2;
          railMesh.position.y = 0.1;
          railMesh.castShadow = true;
          railMesh.receiveShadow = true;
          tableGroup.add(railMesh);

          const ringGeo = new THREE.RingGeometry(2.1, 2.14, 48);
          disposables.push(ringGeo);
          const ringMat = new THREE.MeshStandardMaterial({
            color: 0xd98b46,
            roughness: 0.35,
            metalness: 0.35,
            emissive: 0x3d1d07,
            emissiveIntensity: 0.2,
            side: THREE.DoubleSide,
          });
          disposables.push(ringMat);
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.rotation.x = -Math.PI / 2;
          ringMesh.position.y = 0.115;
          tableGroup.add(ringMesh);

          const pedestalGeo = new THREE.CylinderGeometry(0.85, 1.15, 2.2, 32);
          disposables.push(pedestalGeo);
          const pedestalMat = new THREE.MeshStandardMaterial({
            color: 0x120804,
            roughness: 0.7,
          });
          disposables.push(pedestalMat);
          const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
          pedestal.position.y = -1.1;
          tableGroup.add(pedestal);

          scene.add(tableGroup);

          // 6. Refined Central Ace Tabletop Centerpiece (Scaled appropriately, luminous bronze)
          function createAceEmblemShape(): import("three").Shape {
            const shape = new THREE.Shape();
            // Canonical IKKA spade silhouette scaled to tabletop centerpiece height 0.28 (-0.14 to +0.14)
            shape.moveTo(0, 0.14);
            shape.bezierCurveTo(0.04, 0.1, 0.11, 0.05, 0.11, -0.015);
            shape.bezierCurveTo(0.11, -0.07, 0.065, -0.105, 0.025, -0.105);
            shape.bezierCurveTo(0.005, -0.105, 0.004, -0.09, 0.004, -0.075);
            shape.bezierCurveTo(0.004, -0.1, 0.015, -0.125, 0.03, -0.14);
            shape.lineTo(-0.03, -0.14);
            shape.bezierCurveTo(-0.015, -0.125, -0.004, -0.1, -0.004, -0.075);
            shape.bezierCurveTo(-0.004, -0.09, -0.005, -0.105, -0.025, -0.105);
            shape.bezierCurveTo(-0.065, -0.105, -0.11, -0.07, -0.11, -0.015);
            shape.bezierCurveTo(-0.11, 0.05, -0.04, 0.1, 0, 0.14);
            return shape;
          }

          const aceShape = createAceEmblemShape();
          const aceGeo = new THREE.ExtrudeGeometry(aceShape, {
            depth: 0.035,
            bevelEnabled: true,
            bevelThickness: 0.008,
            bevelSize: 0.008,
            bevelSegments: 3,
          });
          disposables.push(aceGeo);
          aceGeo.center();

          const aceMat = new THREE.MeshStandardMaterial({
            color: 0xdf9845,
            roughness: 0.3,
            metalness: 0.22,
            emissive: 0x5a2d0c,
            emissiveIntensity: 0.45,
          });
          disposables.push(aceMat);

          const aceGroup = new THREE.Group();
          const aceMesh = new THREE.Mesh(aceGeo, aceMat);
          aceMesh.position.set(0, 0.28, 0);
          aceMesh.castShadow = true;
          aceMesh.receiveShadow = true;
          aceGroup.add(aceMesh);

          // Compact bronze tabletop turntable plinth
          const plinthGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.03, 32);
          disposables.push(plinthGeo);
          const plinthMat = new THREE.MeshStandardMaterial({
            color: 0x24150d,
            roughness: 0.4,
            metalness: 0.4,
          });
          disposables.push(plinthMat);
          const plinth = new THREE.Mesh(plinthGeo, plinthMat);
          plinth.position.set(0, 0.125, 0);
          plinth.receiveShadow = true;
          aceGroup.add(plinth);

          const plinthBezelGeo = new THREE.TorusGeometry(0.26, 0.012, 16, 32);
          disposables.push(plinthBezelGeo);
          const plinthBezel = new THREE.Mesh(plinthBezelGeo, ringMat);
          plinthBezel.rotation.x = Math.PI / 2;
          plinthBezel.position.y = 0.135;
          aceGroup.add(plinthBezel);
          tableGroup.add(aceGroup);

          // 7. Three Supporting Men Seated Across and Around the Table
          // Seated positions:
          // - North: Strategy Lead (directly across table from visitor)
          // - West: Visual & Content Director (to visitor's left)
          // - East: Web & Platform Architect (to visitor's right)
          const salonMat = new THREE.MeshStandardMaterial({
            color: 0x30251e,
            roughness: 0.6,
            metalness: 0.1,
          });
          disposables.push(salonMat);

          const chairMat = new THREE.MeshStandardMaterial({
            color: 0x160e09,
            roughness: 0.52,
            metalness: 0.16,
          });
          disposables.push(chairMat);

          const cushionGeo = new THREE.CylinderGeometry(0.44, 0.46, 0.18, 24);
          disposables.push(cushionGeo);
          const pedestalBaseGeo = new THREE.CylinderGeometry(0.12, 0.28, 0.95, 16);
          disposables.push(pedestalBaseGeo);
          const highBackGeo = new THREE.BoxGeometry(0.74, 1.15, 0.08);
          disposables.push(highBackGeo);
          const midBackGeo = new THREE.BoxGeometry(0.7, 0.88, 0.08);
          disposables.push(midBackGeo);
          const armRestGeo = new THREE.BoxGeometry(0.1, 0.08, 0.44);
          disposables.push(armRestGeo);
          const chairCrestGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.74, 16);
          disposables.push(chairCrestGeo);

          const torsoGeo = new THREE.CapsuleGeometry(0.36, 0.72, 8, 16);
          disposables.push(torsoGeo);
          const shoulderGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.72, 12);
          disposables.push(shoulderGeo);
          const neckGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.16, 12);
          disposables.push(neckGeo);
          const headGeo = new THREE.SphereGeometry(0.24, 20, 20);
          disposables.push(headGeo);
          const hairGeo = new THREE.SphereGeometry(0.25, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.55);
          disposables.push(hairGeo);
          const slateGeo = new THREE.BoxGeometry(0.36, 0.02, 0.26);
          disposables.push(slateGeo);

          const handSkinTex = createHandSkinTexture(THREE);
          disposables.push(handSkinTex);
          const handSkinMat = new THREE.MeshStandardMaterial({
            map: handSkinTex,
            roughness: 0.58,
            metalness: 0.04,
          });
          disposables.push(handSkinMat);

          const cuffMat = new THREE.MeshStandardMaterial({
            color: 0xfaf4ec,
            roughness: 0.65,
          });
          disposables.push(cuffMat);

          const cuffGeo = new THREE.CylinderGeometry(0.085, 0.09, 0.045, 16);
          disposables.push(cuffGeo);

          const unitCylinderGeo = new THREE.CylinderGeometry(1, 1, 1, 14);
          disposables.push(unitCylinderGeo);

          function positionArmSegment(
            mesh: import("three").Mesh,
            from: import("three").Vector3,
            to: import("three").Vector3,
            radius: number,
          ) {
            const dir = new THREE.Vector3().subVectors(to, from);
            const len = dir.length();
            mesh.position.copy(from).addScaledVector(dir, 0.5);
            mesh.scale.set(radius, len, radius);
            if (len > 0.001) {
              mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
            }
          }

          // Supporting participant generator: Stylized silhouette, quiet salon presence
          function createSupportingParticipant(
            x: number,
            z: number,
            rotationY: number,
            customProps: {
              backMesh: import("three").Mesh;
              crestMesh?: import("three").Mesh;
              slateMesh?: import("three").Mesh;
              armRestLeft?: import("three").Mesh;
              armRestRight?: import("three").Mesh;
              torsoRotX?: number;
              torsoRotY?: number;
              hairRotX?: number;
            },
          ) {
            const group = new THREE.Group();

            const base = new THREE.Mesh(pedestalBaseGeo, chairMat);
            base.position.y = -0.52;
            group.add(base);

            const cushion = new THREE.Mesh(cushionGeo, chairMat);
            cushion.position.y = -0.05;
            group.add(cushion);

            group.add(customProps.backMesh);
            if (customProps.crestMesh) group.add(customProps.crestMesh);
            if (customProps.armRestLeft) group.add(customProps.armRestLeft);
            if (customProps.armRestRight) group.add(customProps.armRestRight);
            if (customProps.slateMesh) group.add(customProps.slateMesh);

            const torso = new THREE.Mesh(torsoGeo, salonMat);
            torso.position.set(0, 0.61, -0.02);
            torso.rotation.x = customProps.torsoRotX ?? 0.08;
            if (customProps.torsoRotY) torso.rotation.y = customProps.torsoRotY;
            torso.castShadow = true;
            group.add(torso);

            const shoulders = new THREE.Mesh(shoulderGeo, salonMat);
            shoulders.position.set(0, 0.93, 0);
            shoulders.rotation.z = Math.PI / 2;
            group.add(shoulders);

            const neck = new THREE.Mesh(neckGeo, salonMat);
            neck.position.set(0, 1.17, 0.03);
            group.add(neck);

            const head = new THREE.Mesh(headGeo, salonMat);
            head.position.set(0, 1.37, 0.04);
            head.castShadow = true;
            group.add(head);

            const hair = new THREE.Mesh(hairGeo, chairMat);
            hair.position.set(0, 1.39, 0.04);
            hair.rotation.x = customProps.hairRotX ?? -0.15;
            group.add(hair);

            // Left arm resting comfortably on tabletop
            const leftUpper = new THREE.Mesh(unitCylinderGeo, salonMat);
            const leftFore = new THREE.Mesh(unitCylinderGeo, salonMat);
            const leftCuff = new THREE.Mesh(cuffGeo, cuffMat);
            group.add(leftUpper, leftFore, leftCuff);
            const leftSh = new THREE.Vector3(-0.36, 0.92, -0.02);
            const leftEl = new THREE.Vector3(-0.38, 0.54, 0.28);
            const leftWr = new THREE.Vector3(-0.32, 0.16, 0.74);
            positionArmSegment(leftUpper, leftSh, leftEl, 0.085);
            positionArmSegment(leftFore, leftEl, leftWr, 0.078);
            leftCuff.position.copy(leftWr);
            const lDir = new THREE.Vector3().subVectors(leftWr, leftEl).normalize();
            if (lDir.lengthSq() > 0.001) {
              leftCuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), lDir);
            }

            // Right arm resting comfortably on tabletop
            const rightUpper = new THREE.Mesh(unitCylinderGeo, salonMat);
            const rightFore = new THREE.Mesh(unitCylinderGeo, salonMat);
            const rightCuff = new THREE.Mesh(cuffGeo, cuffMat);
            group.add(rightUpper, rightFore, rightCuff);
            const rightSh = new THREE.Vector3(0.36, 0.92, -0.02);
            const rightEl = new THREE.Vector3(0.38, 0.54, 0.28);
            const rightWr = new THREE.Vector3(0.32, 0.16, 0.74);
            positionArmSegment(rightUpper, rightSh, rightEl, 0.085);
            positionArmSegment(rightFore, rightEl, rightWr, 0.078);
            rightCuff.position.copy(rightWr);
            const rDir = new THREE.Vector3().subVectors(rightWr, rightEl).normalize();
            if (rDir.lengthSq() > 0.001) {
              rightCuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), rDir);
            }

            group.position.set(x, 0, z);
            group.rotation.y = rotationY;
            scene.add(group);
            return group;
          }

          // North: Man 1 — Strategy Lead (directly across table from visitor)
          const back1 = new THREE.Mesh(highBackGeo, chairMat);
          back1.position.set(0, 0.58, -0.4);
          const crest1 = new THREE.Mesh(chairCrestGeo, ringMat);
          crest1.position.set(0, 1.15, -0.4);
          crest1.rotation.z = Math.PI / 2;
          createSupportingParticipant(0, -2.35, 0, {
            backMesh: back1,
            crestMesh: crest1,
            torsoRotX: 0.08,
            hairRotX: -0.15,
          });

          // East: Man 2 — Web & Platform Architect (to visitor's right across table)
          const back2 = new THREE.Mesh(midBackGeo, chairMat);
          back2.position.set(0, 0.46, -0.38);
          const slate2 = new THREE.Mesh(slateGeo, ringMat);
          slate2.position.set(-0.18, 0.28, 0.52);
          slate2.rotation.x = -0.2;
          createSupportingParticipant(1.85, -1.65, -Math.PI / 3.2, {
            backMesh: back2,
            slateMesh: slate2,
            torsoRotX: 0.12,
            hairRotX: -0.1,
          });

          // West: Man 3 — Visual & Content Director (to visitor's left across table)
          const back3 = new THREE.Mesh(midBackGeo, chairMat);
          back3.position.set(0, 0.46, -0.38);
          createSupportingParticipant(-1.85, -1.65, Math.PI / 3.2, {
            backMesh: back3,
            torsoRotX: -0.04,
            torsoRotY: 0.08,
            hairRotX: -0.2,
          });

          // 8. Four Physical Playing Cards in Exact Chapter Order
          // Large physical card geometry with high-resolution canvas textures
          const maxAniso = renderer.capabilities.getMaxAnisotropy();
          const cardBackTex = createPhysicalCardBackTexture(THREE);
          cardBackTex.anisotropy = maxAniso;
          disposables.push(cardBackTex);

          const cardFrontTex1 = createPhysicalCardFrontTexture(THREE, 0);
          cardFrontTex1.anisotropy = maxAniso;
          disposables.push(cardFrontTex1);

          const cardFrontTex2 = createPhysicalCardFrontTexture(THREE, 1);
          cardFrontTex2.anisotropy = maxAniso;
          disposables.push(cardFrontTex2);

          const cardFrontTex3 = createPhysicalCardFrontTexture(THREE, 2);
          cardFrontTex3.anisotropy = maxAniso;
          disposables.push(cardFrontTex3);

          const cardFrontTex4 = createPhysicalCardFrontTexture(THREE, 3);
          cardFrontTex4.anisotropy = maxAniso;
          disposables.push(cardFrontTex4);

          // Substantial physical card geometry (0.56 x 0.84 x 0.012)
          const cardGeo = new THREE.BoxGeometry(0.56, 0.84, 0.012);
          disposables.push(cardGeo);

          function createCardMesh(frontTex: import("three").CanvasTexture) {
            const edgeMat = new THREE.MeshStandardMaterial({ color: 0xecdcc9, roughness: 0.6 });
            disposables.push(edgeMat);
            const frontMat = new THREE.MeshStandardMaterial({
              map: frontTex,
              roughness: 0.55,
              metalness: 0.05,
            });
            disposables.push(frontMat);
            const backMat = new THREE.MeshStandardMaterial({
              map: cardBackTex,
              roughness: 0.55,
              metalness: 0.1,
            });
            disposables.push(backMat);

            const cardMesh = new THREE.Mesh(cardGeo, [
              edgeMat,
              edgeMat,
              edgeMat,
              edgeMat,
              frontMat,
              backMat,
            ]);
            cardMesh.castShadow = true;
            cardMesh.receiveShadow = true;
            return cardMesh;
          }

          const cards = [
            createCardMesh(cardFrontTex1),
            createCardMesh(cardFrontTex2),
            createCardMesh(cardFrontTex3),
            createCardMesh(cardFrontTex4),
          ];

          // Tabletop resting layout on felt table (z = 1.36–1.42), fully in view
          const cardRestPositions = [
            new THREE.Vector3(-0.42, 0.123, 1.42),
            new THREE.Vector3(-0.14, 0.124, 1.38),
            new THREE.Vector3(0.14, 0.124, 1.38),
            new THREE.Vector3(0.42, 0.125, 1.42),
          ];

          const cardRestRotations = [
            new THREE.Euler(-Math.PI / 2, 0, 0.06),
            new THREE.Euler(-Math.PI / 2, 0, 0.02),
            new THREE.Euler(-Math.PI / 2, 0, -0.02),
            new THREE.Euler(-Math.PI / 2, 0, -0.06),
          ];

          cards.forEach((card, i) => {
            card.position.copy(cardRestPositions[i]!);
            card.rotation.copy(cardRestRotations[i]!);
            scene.add(card);
          });

          // 9. Single Detailed First-Person Right Hand and Arm (No duplicate or left hand meshes)
          // Enters naturally from the visitor's side (bottom right foreground)
          const visitorRightUpper = new THREE.Mesh(unitCylinderGeo, salonMat);
          const visitorRightFore = new THREE.Mesh(unitCylinderGeo, salonMat);
          const visitorRightCuff = new THREE.Mesh(cuffGeo, cuffMat);
          scene.add(visitorRightUpper, visitorRightFore, visitorRightCuff);

          let visitorRightHand: import("./card-table-hand").HandRig = createRiggedHand(
            true,
            handSkinMat,
          );
          disposables.push(visitorRightHand.skinnedMesh.geometry);
          scene.add(visitorRightHand.skinnedMesh);

          // Asynchronously load LibHand realistic 3D hand model (Marin Šarić, CC BY 3.0)
          const libHandPromise = loadLibHandRig(true)
            .then((rig) => {
              if (cancelled) return;
              scene.remove(visitorRightHand.skinnedMesh);
              visitorRightHand = rig;
              if (rig.group) scene.add(rig.group);
              updateFirstPersonExperience(currentPhaseIndex, currentChapterLift);
            })
            .catch((err) => {
              console.warn("LibHand right hand load failed, keeping fallback:", err);
            });

          // Single right arm anchor points entering from visitor's right
          const rightEntry = new THREE.Vector3(0.54, 0.22, 3.1);
          const rightElbowRest = new THREE.Vector3(0.46, 0.12, 2.45);
          const rightElbowLift = new THREE.Vector3(0.38, 0.22, 2.25);

          // First-person held card target (elevated and angled comfortably toward visitor's eyes)
          const heldCardPos = new THREE.Vector3(0, 0.5, 1.88);
          const heldCardRot = new THREE.Euler(-0.32, 0, 0); // ~18° comfortable tilt facing camera

          // Continuous first-person animation update with single natural right hand grip
          function updateFirstPersonExperience(activeIdx: number, liftT: number) {
            const p = Math.max(0, Math.min(1, liftT));

            // 1. Inactive cards remain at rest on tabletop
            cards.forEach((c, idx) => {
              if (idx !== activeIdx) {
                c.position.copy(cardRestPositions[idx]!);
                c.rotation.copy(cardRestRotations[idx]!);
              }
            });

            // 2. Active card lifts smoothly from its resting spot to held presentation pose
            const activeCard = cards[activeIdx]!;
            const restPos = cardRestPositions[activeIdx]!;
            const restRot = cardRestRotations[activeIdx]!;

            activeCard.position.set(
              THREE.MathUtils.lerp(restPos.x, heldCardPos.x, p),
              THREE.MathUtils.lerp(restPos.y, heldCardPos.y, p),
              THREE.MathUtils.lerp(restPos.z, heldCardPos.z, p),
            );

            activeCard.rotation.set(
              THREE.MathUtils.lerp(restRot.x, heldCardRot.x, p),
              THREE.MathUtils.lerp(restRot.y, heldCardRot.y, p),
              THREE.MathUtils.lerp(restRot.z, heldCardRot.z, p),
            );

            // 3. Single right hand naturally grips the lower right border of the card
            // In card local space: x = +0.38 (right border margin), y = -0.30 (lower quarter), z = +0.07
            const cardGripOffset = new THREE.Vector3(0.38, -0.3, 0.07).applyEuler(
              activeCard.rotation,
            );
            const curRightWrist = activeCard.position.clone().add(cardGripOffset);
            const curRightElbow = new THREE.Vector3().lerpVectors(
              rightElbowRest,
              rightElbowLift,
              p,
            );

            // 4. Sleeve cylinders and cuff follow arm joints seamlessly
            const rightForeDir = new THREE.Vector3()
              .subVectors(curRightWrist, curRightElbow)
              .normalize();
            const rightCuffPos = curRightWrist.clone().addScaledVector(rightForeDir, -0.045);
            visitorRightCuff.position.copy(rightCuffPos);
            if (rightForeDir.lengthSq() > 0.001) {
              visitorRightCuff.quaternion.setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                rightForeDir,
              );
            }
            positionArmSegment(visitorRightUpper, rightEntry, curRightElbow, 0.082);
            positionArmSegment(visitorRightFore, curRightElbow, rightCuffPos, 0.074);

            // 5. High-definition hand wrist rotation and finger grip articulation
            if (visitorRightHand.group) {
              visitorRightHand.group.position.copy(curRightWrist);
              visitorRightHand.group.rotation.copy(activeCard.rotation);
              visitorRightHand.group.rotation.z += THREE.MathUtils.lerp(0.04, 0.08, p);
              visitorRightHand.group.rotation.y += THREE.MathUtils.lerp(-0.06, -0.03, p);
            } else {
              visitorRightHand.wrist.position.copy(curRightWrist);
              visitorRightHand.wrist.rotation.set(
                THREE.MathUtils.lerp(0.08, 1.15, p),
                THREE.MathUtils.lerp(0, -0.22, p),
                THREE.MathUtils.lerp(0, 0.18, p),
              );
            }
            applyHandPose(visitorRightHand, p);

            // 6. Restrained camera gaze: looking at tabletop when card is at rest,
            // rising gently to look at the held card when lifted
            camTarget.set(
              0,
              THREE.MathUtils.lerp(0.38, 0.52, p),
              THREE.MathUtils.lerp(1.0, 1.88, p),
            );
            camera.position.set(0, THREE.MathUtils.lerp(1.3, 1.25, p), 3.15);
            camera.lookAt(camTarget);
          }

          // Initialize at phase 0 rest
          updateFirstPersonExperience(0, 1.0);

          // 10. GSAP ScrollTrigger Integration across the 4 chapters
          let currentPhaseIndex = 0;
          let currentChapterLift = 1.0;
          const trigger = ScrollTrigger.create({
            trigger: wrapperRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            onUpdate: (self) => {
              const p = self.progress;
              setScrollProgress(p);

              let phaseIdx = 0;
              let chapterProgress = 0;

              if (p < PHASE_BOUNDARIES.whoWeAre) {
                phaseIdx = 0;
                chapterProgress = p / PHASE_BOUNDARIES.whoWeAre;
              } else if (p < PHASE_BOUNDARIES.whatWeDo) {
                phaseIdx = 1;
                chapterProgress =
                  (p - PHASE_BOUNDARIES.whoWeAre) /
                  (PHASE_BOUNDARIES.whatWeDo - PHASE_BOUNDARIES.whoWeAre);
              } else if (p < PHASE_BOUNDARIES.ourWork) {
                phaseIdx = 2;
                chapterProgress =
                  (p - PHASE_BOUNDARIES.whatWeDo) /
                  (PHASE_BOUNDARIES.ourWork - PHASE_BOUNDARIES.whatWeDo);
              } else {
                phaseIdx = 3;
                chapterProgress = (p - PHASE_BOUNDARIES.ourWork) / (1.0 - PHASE_BOUNDARIES.ourWork);
              }

              const liftT = computeChapterLift(chapterProgress);
              currentChapterLift = liftT;
              setChapterLift(liftT);
              updateFirstPersonExperience(phaseIdx, liftT);

              const nextPhase = getPhaseForProgress(p);
              currentPhaseIndex = nextPhase;
              setActivePhase(nextPhase);
            },
          });
          scrollTriggerInstance = trigger;

          // 11. Animation Loop with Subtle Table Breathing & Micro-tilt
          let currentTiltX = 0;
          const animStartTime = performance.now();
          const startRenderLoop = () => {
            if (isRenderingLoopRunning) return;
            isRenderingLoopRunning = true;
            const tick = () => {
              if (!isRenderingLoopRunning) return;
              const elapsedTime = (performance.now() - animStartTime) / 1000;
              spotLight.intensity = 3.8 + Math.sin(elapsedTime * 1.5) * 0.15;

              // Restrained 3D micro-tilt on active card hover (simulates gentle hand breathing)
              if (!isReducedMotion) {
                const targetTiltX = pointerRef.current.x * 0.025;
                currentTiltX += (targetTiltX - currentTiltX) * 0.08;
              } else {
                currentTiltX = 0;
              }

              const activeCard = cards[currentPhaseIndex];
              if (activeCard) {
                activeCard.rotation.y = currentTiltX * 0.25;
              }

              if (renderer && scene && camera) {
                renderer.render(scene, camera);
              }
              animFrameId = requestAnimationFrame(tick);
            };
            tick();
          };

          const stopRenderLoop = () => {
            isRenderingLoopRunning = false;
            if (animFrameId) {
              cancelAnimationFrame(animFrameId);
              animFrameId = null;
            }
          };

          // Pointer tracking for restrained hover tilt (never blocks scroll)
          const handlePointerMove = (e: MouseEvent) => {
            if (isReducedMotion) return;
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = -(e.clientY / window.innerHeight) * 2 + 1;
            pointerRef.current.x = Math.max(-1, Math.min(1, x));
            pointerRef.current.y = Math.max(-1, Math.min(1, y));
          };

          const handlePointerLeave = () => {
            pointerRef.current.x = 0;
            pointerRef.current.y = 0;
          };

          pointerMoveHandler = handlePointerMove;
          pointerLeaveHandler = handlePointerLeave;
          window.addEventListener("pointermove", handlePointerMove);
          document.addEventListener("mouseleave", handlePointerLeave);

          // Visibility and Intersection Observer to eliminate offscreen GPU cost
          const handleVisibilityChange = () => {
            isDocVisible = !document.hidden;
            if (!isDocVisible) {
              stopRenderLoop();
            } else if (isIntersectingViewport) {
              startRenderLoop();
            }
          };
          visibilityHandler = handleVisibilityChange;
          document.addEventListener("visibilitychange", handleVisibilityChange);

          if (typeof IntersectionObserver !== "undefined") {
            const observer = new IntersectionObserver(
              ([entry]) => {
                isIntersectingViewport = !!entry?.isIntersecting;
                if (isIntersectingViewport && isDocVisible) {
                  startRenderLoop();
                } else {
                  stopRenderLoop();
                }
              },
              { threshold: 0.05 },
            );
            observer.observe(wrapperRef.current);
            intersectionObserverInstance = observer;
          } else {
            startRenderLoop();
          }

          // 12. Responsive resize handler (with mobile portrait framing and ScrollTrigger sync)
          const onResize = () => {
            if (!mount || !renderer) return;
            const w = mount.clientWidth || window.innerWidth;
            const h = mount.clientHeight || window.innerHeight;
            camera.aspect = w / h;
            camera.fov = w < 768 ? 48 : 36;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            scrollTriggerInstance?.refresh?.();
          };
          resizeHandler = onResize;
          window.addEventListener("resize", onResize);

          // 13. Dynamic Theme Coordination for 3D Scene (Lighting, Materials, Fog, ClearColor)
          function applyTheme(currentTheme: "light" | "dark") {
            const isLight = currentTheme === "light";
            if (renderer) {
              renderer.setClearColor(isLight ? 0xf6efe6 : 0x0e0906, 1);
            }
            scene.fog = new THREE.Fog(isLight ? 0xf0e8dc : 0x18100c, 9.0, 24.0);

            ambientLight.color.setHex(isLight ? 0xfff5ea : 0x523d30);
            ambientLight.intensity = isLight ? 2.6 : 2.2;

            spotLight.color.setHex(isLight ? 0xfffaf2 : 0xfff2e0);
            spotLight.intensity = isLight ? 3.4 : 3.8;

            northRimLight.color.setHex(isLight ? 0xf5d8bf : 0xf2b58d);
            northRimLight.intensity = isLight ? 1.8 : 2.2;
            westRimLight.color.setHex(isLight ? 0xedd0b5 : 0xe8aa80);
            westRimLight.intensity = isLight ? 1.4 : 1.6;
            eastRimLight.color.setHex(isLight ? 0xedd0b5 : 0xe8aa80);
            eastRimLight.intensity = isLight ? 1.4 : 1.6;

            handsLight.color.setHex(isLight ? 0xfff8f0 : 0xfff2e5);
            handsLight.intensity = isLight ? 2.0 : 1.8;

            aceCenterLight.color.setHex(isLight ? 0xffcc88 : 0xffbe7a);
            aceCenterLight.intensity = isLight ? 2.0 : 2.2;

            feltMat.color.setHex(isLight ? 0xd8c8b4 : 0x3d2618);
            feltMat.roughness = isLight ? 0.8 : 0.75;

            railMat.color.setHex(isLight ? 0x543622 : 0x1a0f08);
            ringMat.color.setHex(isLight ? 0xd4884f : 0xd98b46);
            ringMat.emissive.setHex(isLight ? 0x54260a : 0x3d1d07);
            pedestalMat.color.setHex(isLight ? 0x422a1b : 0x120804);
            salonMat.color.setHex(isLight ? 0x2c2621 : 0x30251e);
            chairMat.color.setHex(isLight ? 0x483224 : 0x160c07);
            aceMat.color.setHex(isLight ? 0xe6a855 : 0xdf9845);
            aceMat.emissive.setHex(isLight ? 0x6e3c12 : 0x5a2d0c);
            plinthMat.color.setHex(isLight ? 0x3d2516 : 0x24150d);
          }

          const initialTheme =
            document.documentElement.dataset["ikkaTheme"] === "light" ? "light" : "dark";
          applyTheme(initialTheme);

          const onThemeChange = (e: Event) => {
            const customEvent = e as CustomEvent<{ theme?: "light" | "dark" }>;
            const nextTheme =
              customEvent.detail?.theme ||
              (document.documentElement.dataset["ikkaTheme"] === "light" ? "light" : "dark");
            setTheme(nextTheme);
            applyTheme(nextTheme);
          };
          window.addEventListener("ikka:theme-change", onThemeChange);

          const themeObserver = new MutationObserver(() => {
            const nextTheme =
              document.documentElement.dataset["ikkaTheme"] === "light" ? "light" : "dark";
            setTheme(nextTheme);
            applyTheme(nextTheme);
          });
          themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-ikka-theme"],
          });

          // 14. Dispatch Asset & Scene Readiness for the Intro Landing Sequence
          const centerWorld = new THREE.Vector3(0, 0.28, 0);
          centerWorld.project(camera);
          const targetCenterX = (centerWorld.x * 0.5 + 0.5) * width;
          const targetCenterY = (-centerWorld.y * 0.5 + 0.5) * height;

          const isIntroSeen =
            typeof document !== "undefined" &&
            (document.documentElement.dataset["ikkaIntroSeen"] === "true" ||
              window.sessionStorage.getItem("ikka-intro-seen") === "1");

          if (!isIntroSeen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            aceGroup.visible = false;
          } else {
            aceGroup.visible = true;
          }

          // Coordinate readiness with LibHand 3D models loading
          const dispatchSceneReady = () => {
            if (cancelled) return;
            window.dispatchEvent(
              new CustomEvent("ikka:scene-ready", {
                detail: {
                  targetCenter: { x: targetCenterX, y: targetCenterY },
                },
              }),
            );
          };

          Promise.race([
            libHandPromise,
            new Promise((resolve) => setTimeout(resolve, 1000)),
          ]).finally(() => {
            dispatchSceneReady();
          });

          const onSceneReveal = () => {
            aceGroup.visible = true;
          };
          window.addEventListener("ikka:scene-reveal", onSceneReveal);
        },
      )
      .catch((err: unknown) => {
        console.error("3D Card Table initialization failed; using fallback.", err);
        setWebglSupported(false);
      });

    return () => {
      cancelled = true;
      isRenderingLoopRunning = false;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      scrollTriggerInstance?.kill();
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
      if (pointerMoveHandler) {
        window.removeEventListener("pointermove", pointerMoveHandler);
      }
      if (pointerLeaveHandler) {
        document.removeEventListener("mouseleave", pointerLeaveHandler);
      }
      if (intersectionObserverInstance) {
        intersectionObserverInstance.disconnect();
      }
      disposables.forEach((item) => {
        try {
          item.dispose();
        } catch {
          // ignore disposal errors
        }
      });
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, [isMounted, isReducedMotion, webglSupported]);

  // Jump smoothly to a specific phase
  const scrollToPhase = (targetPhase: number) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const wrapperTop = rect.top + scrollTop;
    const totalHeight = wrapperRef.current.offsetHeight - window.innerHeight;

    // Phase center targets in plateau reading range
    const targets = [0.125, 0.375, 0.625, 0.875];
    const targetScrollY = wrapperTop + totalHeight * targets[targetPhase]!;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  // Skip entirely past the 3D table section to page overview
  const skipToOverview = () => {
    const target = document.getElementById("page-overview");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      target.focus({ preventScroll: true });
    }
  };

  // Shared Contact Modal Dialog (Radix Dialog with accessible focus trap, Escape to close)
  const contactModal = (
    <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto bg-[var(--ikka-surface)] border-[var(--ikka-line)] text-[var(--ikka-ink)] p-6 sm:p-8">
        <DialogHeader>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--ikka-accent)] uppercase tracking-wider mb-1">
            <Spade className="w-3.5 h-3.5" />
            <span>04 / TAKE YOUR PLACE AT THE TABLE</span>
          </div>
          <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-[var(--ikka-ink)]">
            Start a conversation with ekka
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[var(--ikka-muted)]">
            Tell us about your brand, platform, or creative campaign. We respond within one business
            day with clear scope and sprint timelines.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <ContactForm />
        </div>
      </DialogContent>
    </Dialog>
  );

  // Fallback presentation for reduced-motion, non-WebGL, or server render
  if (!webglSupported || isReducedMotion || !isMounted) {
    return (
      <section className="card-table-fallback py-20 md:py-28 bg-[var(--ikka-surface)] border-b border-[var(--ikka-line)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--ikka-accent)] mb-3">
                <Spade className="w-4 h-4" />
                <span>ekka · THE FIRST-PERSON CARD TABLE EXPERIENCE</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--ikka-ink)]">
                Your ace in business.
              </h2>
              <p className="text-[var(--ikka-muted)] text-base md:text-lg mt-3 max-w-2xl">
                Four participants at the salon table. Experience each chapter as the cards are
                dealt, presented, and held in hand.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => setIsContactDialogOpen(true)}
              className="rounded-full px-6 py-5 bg-[var(--ikka-accent)] hover:bg-[var(--ikka-highlight)] text-[var(--ikka-accent-contrast)] font-semibold shadow-sm cursor-pointer"
            >
              Start an enquiry <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Who we are */}
            <div className="card-table-card rounded-2xl p-6 bg-[var(--ikka-page)] border border-[var(--ikka-line)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[var(--ikka-accent)]">
                    01 / WHO WE ARE
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)] bg-[var(--ikka-surface)] px-2 py-0.5 rounded border border-[var(--ikka-line)]">
                    A ♠
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-2">Studio Vision</h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed mb-4">
                  ekka partners directly with ambitious founders to engineer high-performance platforms,
                  enduring brand identities, and growth content.
                </p>

                <div className="space-y-1.5 mb-2 text-xs text-[var(--ikka-ink)] font-medium">
                  <div className="p-2 rounded-lg bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                    Bespoke Web Platforms
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                    Viral Social & Reels
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--ikka-surface)] border border-[var(--ikka-line)]">
                    Brand Systems & Design
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--ikka-line)] mt-6">
                <Link
                  to="/services"
                  className="text-xs font-bold text-[var(--ikka-accent)] hover:underline inline-flex items-center gap-1"
                >
                  Explore disciplines <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: What we do */}
            <div className="card-table-card rounded-2xl p-6 bg-[var(--ikka-page)] border border-[var(--ikka-line)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[var(--ikka-accent)]">
                    02 / WHAT WE DO
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)] bg-[var(--ikka-surface)] px-2 py-0.5 rounded border border-[var(--ikka-line)]">
                    K ♠
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-2">Six Capabilities</h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed mb-4">
                  Web engineering, viral video production, brand systems, local SEO, and paid
                  marketing.
                </p>

                <div className="space-y-1.5 mb-2 text-xs">
                  {services.slice(0, 4).map((s, i) => (
                    <div
                      key={s.title}
                      className="p-2 rounded-lg bg-[var(--ikka-surface)] border border-[var(--ikka-line)] flex items-center justify-between"
                    >
                      <span className="font-medium text-[var(--ikka-ink)] truncate">
                        0{i + 1} · {s.title}
                      </span>
                      <span className="text-[10px] text-[var(--ikka-muted)] shrink-0 ml-1">
                        {s.enquiry}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--ikka-line)] mt-6">
                <Link
                  to="/services"
                  className="text-xs font-bold text-[var(--ikka-accent)] hover:underline inline-flex items-center gap-1"
                >
                  Explore services <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3: Our work */}
            <div className="card-table-card rounded-2xl p-6 bg-[var(--ikka-page)] border border-[var(--ikka-line)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[var(--ikka-accent)]">
                    03 / OUR WORK
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)] bg-[var(--ikka-surface)] px-2 py-0.5 rounded border border-[var(--ikka-line)]">
                    Q ♠
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-2">Proven Impact</h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed mb-4">
                  5 shipped case studies including Memora Vacations and Dyu Art Cafe.
                </p>

                <div className="space-y-3 mb-2">
                  {projects.slice(2, 4).map((p) => (
                    <div
                      key={p.slug}
                      className="p-3 rounded-xl bg-[var(--ikka-surface)] border border-[var(--ikka-line)]"
                    >
                      {p.image && (
                        <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-2 bg-[var(--ikka-surface-muted)]">
                          <img
                            src={p.image}
                            alt={p.imageAlt || p.title}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <span className="text-[10px] font-bold text-[var(--ikka-accent)] uppercase tracking-wider block">
                        {p.category} · {p.descriptor}
                      </span>
                      <h4 className="font-bold text-sm text-[var(--ikka-ink)] mt-0.5">{p.title}</h4>
                      {p.highlights && p.highlights[0] && (
                        <p className="text-xs text-[var(--ikka-muted)] mt-1 font-medium">
                          {p.highlights[0]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--ikka-line)] mt-6">
                <Link
                  to="/work"
                  className="text-xs font-bold text-[var(--ikka-accent)] hover:underline inline-flex items-center gap-1"
                >
                  View portfolio <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 4: Contact us */}
            <div className="card-table-card rounded-2xl p-6 bg-[var(--ikka-page)] border border-[var(--ikka-line)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[var(--ikka-accent)]">
                    04 / CONTACT US
                  </span>
                  <span className="text-xs font-bold text-[var(--ikka-ink)] bg-[var(--ikka-surface)] px-2 py-0.5 rounded border border-[var(--ikka-line)]">
                    J ♠
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ikka-ink)] mb-2">Take Your Place</h3>
                <p className="text-sm text-[var(--ikka-muted)] leading-relaxed mb-4">
                  One transparent sprint roadmap, timeline, and price with zero agency bloat.
                </p>

                <div className="space-y-2 mb-2">
                  {processSteps.map(([stepNum, stepTitle, stepDesc]) => (
                    <div
                      key={stepNum}
                      className="p-2 rounded-lg bg-[var(--ikka-surface)] border border-[var(--ikka-line)] text-xs"
                    >
                      <span className="font-mono font-bold text-[var(--ikka-accent)] mr-1">
                        {stepNum}
                      </span>
                      <strong className="text-[var(--ikka-ink)]">{stepTitle}</strong>
                      <p className="text-[11px] text-[var(--ikka-muted)] mt-0.5">{stepDesc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--ikka-line)] mt-6">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setIsContactDialogOpen(true)}
                  className="w-full rounded-full bg-[var(--ikka-accent)] hover:bg-[var(--ikka-highlight)] text-[var(--ikka-accent-contrast)] text-xs font-semibold cursor-pointer"
                >
                  Send an enquiry <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        {contactModal}
      </section>
    );
  }

  // 3D First-Person Experience Render
  return (
    <section ref={wrapperRef} className="card-table-experience relative w-full h-[400vh]">
      {/* Sticky Fullscreen 3D Viewport */}
      <div className="sticky top-0 h-screen h-[100svh] w-full overflow-hidden bg-[var(--ikka-page)] transition-colors duration-300">
        {/* Three.js Canvas Container */}
        <div ref={canvasMountRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Ambient Salon Vignette */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            theme === "light"
              ? "bg-[radial-gradient(circle_at_50%_50%,transparent_42%,rgba(246,239,230,0.68)_100%)]"
              : "bg-[radial-gradient(circle_at_50%_50%,transparent_42%,rgba(14,9,6,0.78)_100%)]"
          }`}
        />

        {/* Semantic HTML Overlay: Direct card-aligned presentation (NO separate floating panel on the left) */}
        <div className="absolute inset-0 w-full h-full flex flex-col justify-between p-4 sm:p-6 md:p-8 pointer-events-none z-10">
          {/* Header Bar: Quiet, subtle skip link at top right */}
          <div className="flex items-center justify-end pointer-events-auto">
            <a
              href="#page-overview"
              onClick={(e) => {
                e.preventDefault();
                skipToOverview();
              }}
              aria-label="Skip card table experience and jump to page overview"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--ikka-surface)]/75 hover:bg-[var(--ikka-surface)] backdrop-blur-sm border border-[var(--ikka-line)]/75 text-[11px] font-medium text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] transition-colors cursor-pointer shadow-sm"
            >
              <span>Skip to overview</span>
              <ArrowDown className="w-3 h-3 text-[var(--ikka-muted)]" />
            </a>
          </div>

          {/* Accessible screen-reader live region mirroring the physical card text */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            <h2>
              {CHAPTER_CARDS_DATA[activePhase]?.kicker}: {CHAPTER_CARDS_DATA[activePhase]?.title}
            </h2>
            <p>{CHAPTER_CARDS_DATA[activePhase]?.subtitle}</p>
            <ul>
              {CHAPTER_CARDS_DATA[activePhase]?.items.map((it) => (
                <li key={it.label}>
                  <strong>{it.label}</strong>: {it.detail || ""} {it.metric ? `(${it.metric})` : ""}
                </li>
              ))}
            </ul>
          </div>

          {/* Transparent interactive hit region over the physical card */}
          <div className="pointer-events-none flex items-center justify-center w-full my-auto pb-4 sm:pb-8">
            <button
              type="button"
              onClick={() => {
                if (activePhase === 3) setIsContactDialogOpen(true);
                else if (activePhase === 2) window.location.href = "/work";
                else if (activePhase === 1) window.location.href = "/services";
                else scrollToPhase(1);
              }}
              aria-label={`${CHAPTER_CARDS_DATA[activePhase]?.kicker} - ${CHAPTER_CARDS_DATA[activePhase]?.title}. Click to ${
                activePhase === 3
                  ? "open contact dialogue"
                  : activePhase === 2
                    ? "view case studies"
                    : "deal next card"
              }`}
              className="pointer-events-auto w-[280px] sm:w-[400px] h-[420px] sm:h-[580px] cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ikka-accent)] opacity-0"
              title={activePhase === 3 ? "Click to send enquiry" : "Click to interact with card"}
            />
          </div>

          {/* Bottom Bar: Understated, secondary chapter navigation and scroll cue (no competition with table) */}
          <div className="flex items-center justify-between gap-3 pointer-events-auto">
            {/* Understated Phase Navigation Pills */}
            <nav
              aria-label="Experience phases"
              className="flex items-center gap-1 p-1 rounded-full bg-[var(--ikka-surface)]/80 backdrop-blur-md border border-[var(--ikka-line)]/75 shadow-sm max-w-full overflow-x-auto"
            >
              {[
                { full: "01 Who we are", short: "01 Who", phase: 0 },
                { full: "02 What we do", short: "02 What", phase: 1 },
                { full: "03 Our work", short: "03 Work", phase: 2 },
                { full: "04 Contact us", short: "04 Contact", phase: 3 },
              ].map((item) => (
                <button
                  key={item.full}
                  type="button"
                  onClick={() => scrollToPhase(item.phase)}
                  aria-label={`Jump to ${item.full}`}
                  aria-current={activePhase === item.phase ? "step" : undefined}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer shrink-0 ${
                    activePhase === item.phase
                      ? "bg-[var(--ikka-accent)] text-[var(--ikka-accent-contrast)] shadow-sm"
                      : "text-[var(--ikka-muted)] hover:text-[var(--ikka-ink)] hover:bg-[var(--ikka-surface-muted)]"
                  }`}
                >
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.full}</span>
                </button>
              ))}
            </nav>

            {/* Contextual Action Button & Scroll Cue */}
            <div className="flex items-center gap-2">
              {activePhase === 3 ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setIsContactDialogOpen(true)}
                  className="rounded-full px-3.5 py-1 h-7 text-xs font-semibold bg-[#b84c18] hover:bg-[#a03e12] text-white shadow-sm cursor-pointer"
                >
                  Send an enquiry <ArrowRight className="ml-1 w-3 h-3" />
                </Button>
              ) : activePhase === 2 ? (
                <Link
                  to="/work"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[var(--ikka-accent)] hover:underline px-2.5 py-1 rounded-full bg-[var(--ikka-surface)]/60 border border-[var(--ikka-line)]/60"
                >
                  All {projects.length} projects <ArrowUpRight className="w-3 h-3" />
                </Link>
              ) : activePhase === 1 ? (
                <Link
                  to="/services"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[var(--ikka-accent)] hover:underline px-2.5 py-1 rounded-full bg-[var(--ikka-surface)]/60 border border-[var(--ikka-line)]/60"
                >
                  All services <ArrowUpRight className="w-3 h-3" />
                </Link>
              ) : null}

              {/* Subtle Scroll Cue */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--ikka-surface)]/60 backdrop-blur-sm border border-[var(--ikka-line)]/60 text-[11px] text-[var(--ikka-muted)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ikka-accent)]" />
                <span>{activePhase === 3 ? "Scroll for footer" : "Scroll to deal"}</span>
                <ArrowDown className="w-3 h-3 text-[var(--ikka-accent)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {contactModal}
    </section>
  );
}
