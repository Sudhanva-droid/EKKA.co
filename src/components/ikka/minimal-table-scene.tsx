import { useEffect, useRef, useState, useTransition } from "react";
import * as THREE from "three";
import { Spade, playCardSnapSound } from "./site";
import { IKKA_SPADE_PATH } from "./brand-paths";

interface MinimalTableSceneProps {
  className?: string;
  isReducedMotion?: boolean;
  activeSlideIndex?: number;
}

/**
 * Checks whether WebGL is truly available and functional in the current browser/device.
 */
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

/**
 * Procedural canvas texture generator for table felt baize.
 * Creates subtle radial studio velvet illumination falloff and stamps the official IKKA spade watermark.
 */
function createFeltTexture(theme: "light" | "dark"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const isDark = theme === "dark";
  const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 256);
  if (isDark) {
    grad.addColorStop(0, "#22150c");
    grad.addColorStop(0.65, "#180f08");
    grad.addColorStop(1, "#100905");
  } else {
    grad.addColorStop(0, "#dfcdb9");
    grad.addColorStop(0.65, "#d4c1aa");
    grad.addColorStop(1, "#c2ad94");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Stamp authentic IKKA hollow spade mark prominently in the center of the baize
  try {
    ctx.save();
    ctx.translate(256, 256);
    const scale = 0.62;
    ctx.scale(scale, scale);
    ctx.translate(-123.5, -142.5);
    ctx.fillStyle = isDark ? "rgba(223, 155, 86, 0.22)" : "rgba(196, 85, 27, 0.18)";
    const p = new Path2D(IKKA_SPADE_PATH);
    ctx.fill(p, "evenodd");

    // Luminous inner/outer contour highlight
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? "rgba(223, 155, 86, 0.35)" : "rgba(196, 85, 27, 0.28)";
    ctx.stroke(p);
    ctx.restore();
  } catch {
    // Graceful fallback if Path2D is not available
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = true;
  return texture;
}

/**
 * Loads high-res card art asynchronously over a synchronous warm parchment placeholder.
 * Prevents playing cards from ever rendering pitch-black while textures decode.
 */
function loadCardTextureWithPlaceholder(
  url: string,
  isDark: boolean,
  label = "EKKA",
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 714;
  const ctx = canvas.getContext("2d")!;

  // 1. Synchronous warm parchment card stock
  ctx.fillStyle = isDark ? "#241812" : "#FAF6EF";
  ctx.fillRect(0, 0, 512, 714);

  // Subtle interior borders
  ctx.strokeStyle = isDark ? "rgba(212, 163, 89, 0.45)" : "rgba(201, 100, 66, 0.38)";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 464, 666);

  ctx.strokeStyle = isDark ? "rgba(212, 163, 89, 0.2)" : "rgba(201, 100, 66, 0.18)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(32, 32, 448, 650);

  try {
    ctx.save();
    ctx.translate(256, 330);
    const scale = 0.58;
    ctx.scale(scale, scale);
    ctx.translate(-123.5, -142.5);
    ctx.fillStyle = isDark ? "#D4A359" : "#C96442";
    const p = new Path2D(IKKA_SPADE_PATH);
    ctx.fill(p, "evenodd");
    ctx.restore();
  } catch {
    // Fallback if Path2D is unavailable
  }

  ctx.font = "bold 26px serif";
  ctx.fillStyle = isDark ? "#D4A359" : "#191816";
  ctx.textAlign = "center";
  ctx.fillText(label, 256, 468);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 8;
  texture.needsUpdate = true;

  // 2. Asynchronously load high-res card art and hot-swap
  if (typeof Image !== "undefined") {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      ctx.clearRect(0, 0, 512, 714);
      ctx.drawImage(img, 0, 0, 512, 714);
      texture.needsUpdate = true;
    };
    img.src = url;
  }

  return texture;
}

/**
 * Minimal atmospheric 3D round table scene with standing upright IKKA cards.
 * Features:
 * - Upright standing cards in 3D perspective with realistic thickness and crisp foil edges.
 * - Active featured project card synchronized with the carousel state.
 * - Seamless round table composition with no rectangular clipping plane.
 * - Subtle gyro-style pointer responsive tilt that settles smoothly to rest.
 * - Fully synchronized theme switching, memory cleanup, and high-fidelity static fallback.
 */
export function MinimalTableScene({
  className = "",
  isReducedMotion = false,
  activeSlideIndex = 0,
}: MinimalTableSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [webglSupported, setWebglSupported] = useState<boolean>(false);
  const [, startTransition] = useTransition();

  const activeSlideRef = useRef(activeSlideIndex);
  activeSlideRef.current = activeSlideIndex;

  useEffect(() => {
    setMounted(true);
    startTransition(() => {
      setWebglSupported(isWebGLAvailable());
    });
  }, []);

  useEffect(() => {
    if (!mounted || !webglSupported || !mountRef.current) return;

    let destroyed = false;
    let animFrameId = 0;

    const container = mountRef.current;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;

    // 1. Scene & Camera setup (Eye-level vantage looking at prominent upright card installation)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 1.28, 4.38);
    camera.lookAt(0, 0.68, 0);

    // Dynamic camera frustum fitting - guarantees the complete table and cards stay inside canvas at all widths
    const fitCamera = (w: number, h: number) => {
      const aspect = w / h;
      camera.aspect = aspect;

      // Outer table diameter with rim is ~2.70, cards reach y ~ 1.76
      const targetSpanH = 3.32;
      const targetSpanV = 2.36;
      const distance = 4.38;

      const vFovHoriz = 2 * Math.atan(targetSpanH / (2 * distance * aspect)) * (180 / Math.PI);
      const vFovVert = 2 * Math.atan(targetSpanV / (2 * distance)) * (180 / Math.PI);
      const calcVfov = Math.max(vFovVert, vFovHoriz);

      camera.fov = Math.max(28, Math.min(calcVfov, 48));
      camera.updateProjectionMatrix();
      renderer?.setSize(w, h);
    };

    // 2. Renderer setup with transparency and PCF shadows
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      container.appendChild(renderer.domElement);
    } catch {
      setWebglSupported(false);
      return;
    }

    fitCamera(width, height);

    // Determine current theme
    const getTheme = (): "light" | "dark" => {
      return document.documentElement.dataset["ikkaTheme"] === "dark" ||
        document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
    };

    let currentTheme = getTheme();

    const getColors = (t: "light" | "dark") => {
      if (t === "dark") {
        return {
          felt: 0x160e08,
          rim: 0x3d2417,
          brass: 0xdf9b56,
          edge: 0xdf9a56,
          ambient: 0xfff5ea,
          ambientIntensity: 0.95,
          keyLight: 0xffedd6,
          keyIntensity: 2.3,
          fillLight: 0xd4884f,
          fillIntensity: 0.65,
        };
      }
      return {
        felt: 0xd4c2ab,
        rim: 0x5a361c,
        brass: 0xc88f4c,
        edge: 0xb58245,
        ambient: 0xfff8f0,
        ambientIntensity: 1.15,
        keyLight: 0xfff5ea,
        keyIntensity: 2.2,
        fillLight: 0xe29358,
        fillIntensity: 0.65,
      };
    };

    let colors = getColors(currentTheme);

    // 3. 3-Point Studio Lighting
    const ambientLight = new THREE.AmbientLight(colors.ambient, colors.ambientIntensity);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(colors.keyLight, colors.keyIntensity);
    directionalLight.position.set(3.4, 5.8, 3.6);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 12;
    directionalLight.shadow.camera.left = -2.5;
    directionalLight.shadow.camera.right = 2.5;
    directionalLight.shadow.camera.top = 2.5;
    directionalLight.shadow.camera.bottom = -2.5;
    directionalLight.shadow.bias = -0.001;
    directionalLight.shadow.normalBias = 0.02;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(colors.fillLight, colors.fillIntensity);
    fillLight.position.set(-4.0, 3.2, -1.2);
    scene.add(fillLight);

    const topRimLight = new THREE.DirectionalLight(0xffffff, 0.65);
    topRimLight.position.set(0, 4.8, -3.2);
    scene.add(topRimLight);

    // 4. Circular Table Architecture
    const tableRadius = 1.34;
    const rimThickness = 0.08;

    // A. Outer Walnut Rim
    const rimBaseGeometry = new THREE.CylinderGeometry(tableRadius, tableRadius, rimThickness, 64);
    const rimMaterial = new THREE.MeshStandardMaterial({
      color: colors.rim,
      roughness: 0.38,
      metalness: 0.16,
    });
    const rimBaseMesh = new THREE.Mesh(rimBaseGeometry, rimMaterial);
    rimBaseMesh.position.y = -rimThickness / 2;
    scene.add(rimBaseMesh);

    // B. Beveled Upper Armrest Rail
    const rimTopGeometry = new THREE.CylinderGeometry(tableRadius - 0.025, tableRadius, 0.028, 64);
    const rimTopMesh = new THREE.Mesh(rimTopGeometry, rimMaterial);
    rimTopMesh.position.y = 0.014;
    scene.add(rimTopMesh);

    // C. Polished Brass / Copper Inlay Ring
    const brassRingGeometry = new THREE.TorusGeometry(1.22, 0.0085, 16, 64);
    const brassMaterial = new THREE.MeshStandardMaterial({
      color: colors.brass,
      roughness: 0.22,
      metalness: 0.88,
    });
    const brassMesh = new THREE.Mesh(brassRingGeometry, brassMaterial);
    brassMesh.rotation.x = Math.PI / 2;
    brassMesh.position.y = 0.02;
    scene.add(brassMesh);

    // D. Recessed Felt Playing Surface
    let feltTexture = createFeltTexture(currentTheme);
    const feltGeometry = new THREE.CylinderGeometry(1.215, 1.215, 0.07, 64);
    const feltMaterial = new THREE.MeshStandardMaterial({
      map: feltTexture,
      roughness: 0.94,
      metalness: 0.01,
    });
    const feltMesh = new THREE.Mesh(feltGeometry, feltMaterial);
    feltMesh.position.y = -0.012;
    feltMesh.receiveShadow = true;
    scene.add(feltMesh);

    // E. Soft radial contact shadow under the table
    const shadowPlaneGeo = new THREE.PlaneGeometry(tableRadius * 2.5, tableRadius * 2.5);
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext("2d")!;
    const grad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 124);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.44)");
    grad.addColorStop(0.65, "rgba(0, 0, 0, 0.12)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -rimThickness - 0.025;
    scene.add(shadowPlane);

    // 5. Standing Upright Cards Group
    const cardWidth = 1.15;
    const cardHeight = 1.6;
    const cardThickness = 0.032;

    const isDark = currentTheme === "dark";
    const cardBaseColor = isDark ? 0xf5eee3 : 0xfaf6ef;

    const cardAceTexture = loadCardTextureWithPlaceholder(
      "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
      isDark,
      "ACE OF BUILD",
    );
    const cardKingTexture = loadCardTextureWithPlaceholder(
      "/brand/png/cards/Ikka_Card_King_of_Growth.png",
      isDark,
      "KING OF GROWTH",
    );
    const cardQueenTexture = loadCardTextureWithPlaceholder(
      "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
      isDark,
      "QUEEN OF AUTO",
    );
    const cardKingsCoffeeTexture = loadCardTextureWithPlaceholder(
      "/projects/kings-coffee-co/IMG_8551.jpg",
      isDark,
      "KINGS COFFEE",
    );
    const cardBackTexture = loadCardTextureWithPlaceholder(
      "/brand/png/cards/Ikka_Card_Back.png",
      isDark,
      "EKKA",
    );

    const projectCardTextures = [
      cardAceTexture,
      cardKingTexture,
      cardQueenTexture,
      cardKingsCoffeeTexture,
    ];

    const createCardEdgeMat = () =>
      new THREE.MeshStandardMaterial({
        color: colors.edge,
        roughness: 0.22,
        metalness: 0.76,
      });

    const initialTexture =
      projectCardTextures[activeSlideRef.current % projectCardTextures.length] || cardAceTexture;

    const heroCardMaterials: THREE.Material[] = [
      createCardEdgeMat(),
      createCardEdgeMat(),
      createCardEdgeMat(),
      createCardEdgeMat(),
      new THREE.MeshStandardMaterial({
        color: cardBaseColor,
        map: initialTexture,
        roughness: 0.32,
        metalness: 0.04,
      }),
      new THREE.MeshStandardMaterial({
        color: cardBaseColor,
        map: cardBackTexture,
        roughness: 0.32,
        metalness: 0.04,
      }),
    ];

    const secondaryCardMaterials: THREE.Material[] = [
      createCardEdgeMat(),
      createCardEdgeMat(),
      createCardEdgeMat(),
      createCardEdgeMat(),
      new THREE.MeshStandardMaterial({
        color: cardBaseColor,
        map: cardBackTexture,
        roughness: 0.32,
        metalness: 0.04,
      }),
      new THREE.MeshStandardMaterial({
        color: cardBaseColor,
        map: cardKingTexture,
        roughness: 0.32,
        metalness: 0.04,
      }),
    ];

    const cardGeometry = new THREE.BoxGeometry(cardWidth, cardHeight, cardThickness);

    // Card Stand / Gyro Group
    const cardStandGroup = new THREE.Group();

    // Sculpted plinth
    const plinthGeo = new THREE.BoxGeometry(1.72, 0.046, 0.48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: colors.rim,
      roughness: 0.42,
      metalness: 0.18,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.set(0, 0.018, -0.04);
    plinthMesh.receiveShadow = true;
    plinthMesh.castShadow = true;
    cardStandGroup.add(plinthMesh);

    // Hero Card 1 (Front Left, facing viewer with slight angle and backward tilt)
    const card1BaseY = cardHeight / 2 + 0.026;
    const card1BaseRotY = -0.15;
    const card1 = new THREE.Mesh(cardGeometry, heroCardMaterials);
    card1.position.set(-0.24, card1BaseY, 0.12);
    card1.rotation.set(-0.11, card1BaseRotY, 0.015);
    card1.castShadow = true;
    card1.receiveShadow = true;
    cardStandGroup.add(card1);

    // Secondary Card 2 (Standing behind to the right)
    const card2 = new THREE.Mesh(cardGeometry, secondaryCardMaterials);
    card2.position.set(0.35, cardHeight / 2 + 0.026, -0.16);
    card2.rotation.set(-0.08, 0.24, -0.015);
    card2.castShadow = true;
    card2.receiveShadow = true;
    cardStandGroup.add(card2);

    scene.add(cardStandGroup);

    // 6. Tactile Gyro-Style Pointer Movement for responsive 3D interaction
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    const maxTiltX = 0.09;
    const maxTiltY = 0.13;
    const lerpSpeed = 0.05;

    // Gentle physical entrance state
    let entranceStart = isReducedMotion ? 1 : 0;
    let entranceDone = isReducedMotion;
    const entranceDuration = 1200;

    // Card flip / transition on slide change
    let currentAppliedSlide = activeSlideRef.current;
    let flipStartTime = 0;
    let isFlipping = false;

    const onPointerMove = (e: PointerEvent) => {
      if (isReducedMotion || e.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const heroEl = container.closest("section") || container;
      const heroRect = heroEl.getBoundingClientRect();
      const centerX = heroRect.left + heroRect.width / 2;
      const centerY = heroRect.top + heroRect.height / 2;

      const normX = (e.clientX - centerX) / (heroRect.width / 2);
      const normY = (e.clientY - centerY) / (heroRect.height / 2);

      targetTiltY = Math.max(-1, Math.min(1, normX)) * maxTiltY;
      targetTiltX = -Math.max(-1, Math.min(1, normY)) * maxTiltX;
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    // 7. Theme Synchronization
    const handleThemeChange = () => {
      currentTheme = getTheme();
      colors = getColors(currentTheme);

      ambientLight.color.setHex(colors.ambient);
      ambientLight.intensity = colors.ambientIntensity;
      directionalLight.color.setHex(colors.keyLight);
      directionalLight.intensity = colors.keyIntensity;
      fillLight.color.setHex(colors.fillLight);
      fillLight.intensity = colors.fillIntensity;

      rimMaterial.color.setHex(colors.rim);
      brassMaterial.color.setHex(colors.brass);
      [heroCardMaterials, secondaryCardMaterials].forEach((matArray) => {
        for (let i = 0; i < 4; i++) {
          const m = matArray[i] as THREE.MeshStandardMaterial;
          if (m && m.color) m.color.setHex(colors.edge);
        }
      });

      feltTexture.dispose();
      feltTexture = createFeltTexture(currentTheme);
      feltMaterial.map = feltTexture;
      feltMaterial.needsUpdate = true;
    };

    window.addEventListener("ikka:theme-change", handleThemeChange);

    // 8. Responsive Resizing
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 360;
      fitCamera(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation & Tab Visibility Management
    let isTabVisible = document.visibilityState === "visible";
    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const renderLoop = () => {
      if (destroyed) return;

      if (isTabVisible) {
        const now = performance.now();

        // Check if active slide index changed from parent carousel
        if (activeSlideRef.current !== currentAppliedSlide) {
          currentAppliedSlide = activeSlideRef.current;
          const targetTex = projectCardTextures[currentAppliedSlide % projectCardTextures.length];
          if (targetTex) {
            const frontMat = heroCardMaterials[4] as THREE.MeshStandardMaterial;
            frontMat.map = targetTex;
            frontMat.needsUpdate = true;
          }
          playCardSnapSound();
          if (!isReducedMotion) {
            flipStartTime = now;
            isFlipping = true;
          }
        }

        // Card flip animation on slide transition: two-phase physical deal curve
        let flipYaw = 0;
        let flipLift = 0;
        if (isFlipping && !isReducedMotion) {
          const elapsed = now - flipStartTime;
          if (elapsed < 60) {
            // Phase 1: 60ms anticipation wind-up with -0.06 rad counter-rotation
            const t1 = elapsed / 60;
            const easeAnticipation = Math.sin(t1 * Math.PI * 0.5);
            flipYaw = -0.06 * easeAnticipation;
            flipLift = 0.02 * easeAnticipation;
          } else if (elapsed < 440) {
            // Phase 2: Overdamped spring snap into place with micro-settle and 0.11 lift arc
            const t2 = (elapsed - 60) / 380;
            const liftProgress = elapsed / 440;
            flipLift = 0.11 * Math.sin(liftProgress * Math.PI);

            // Overdamped spring equation: quick positive swing decaying smoothly to zero
            const springProgress = t2 * Math.PI * 1.5;
            const decay = Math.exp(-t2 * 4.2);
            flipYaw = 0.44 * Math.sin(springProgress) * decay;
          } else {
            isFlipping = false;
            flipYaw = 0;
            flipLift = 0;
          }
        }

        card1.position.y = card1BaseY + flipLift;
        card1.rotation.y = card1BaseRotY + flipYaw;

        // Entrance animation
        let entranceY = 0;
        let entrancePitch = 0;
        if (!entranceDone) {
          if (!entranceStart) entranceStart = now;
          const elapsed = now - entranceStart;
          const progress = Math.min(1, elapsed / entranceDuration);
          const ease = 1 - Math.pow(1 - progress, 3);
          entranceY = (1 - ease) * -0.28;
          entrancePitch = (1 - ease) * 0.08;
          if (progress >= 1) entranceDone = true;
        }

        cardStandGroup.position.y = entranceY;

        if (!isReducedMotion) {
          const deltaX = targetTiltX - currentTiltX;
          const deltaY = targetTiltY - currentTiltY;

          if (
            Math.abs(deltaX) > 0.0001 ||
            Math.abs(deltaY) > 0.0001 ||
            !entranceDone ||
            isFlipping
          ) {
            currentTiltX += deltaX * lerpSpeed;
            currentTiltY += deltaY * lerpSpeed;
            cardStandGroup.rotation.x = currentTiltX + entrancePitch;
            cardStandGroup.rotation.y = currentTiltY;
          }
        }

        renderer?.render(scene, camera);
      }

      animFrameId = requestAnimationFrame(renderLoop);
    };

    animFrameId = requestAnimationFrame(renderLoop);

    // 10. Robust Resource Disposal
    return () => {
      destroyed = true;
      cancelAnimationFrame(animFrameId);

      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("ikka:theme-change", handleThemeChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      }

      feltGeometry.dispose();
      feltMaterial.dispose();
      feltTexture.dispose();
      rimBaseGeometry.dispose();
      rimTopGeometry.dispose();
      rimMaterial.dispose();
      brassRingGeometry.dispose();
      brassMaterial.dispose();
      shadowPlaneGeo.dispose();
      shadowTexture.dispose();
      shadowMat.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      cardGeometry.dispose();
      cardAceTexture.dispose();
      cardBackTexture.dispose();
      cardKingTexture.dispose();
      cardQueenTexture.dispose();
      heroCardMaterials.forEach((m) => m.dispose());
      secondaryCardMaterials.forEach((m) => m.dispose());
    };
  }, [mounted, webglSupported, isReducedMotion]);

  if (!mounted || !webglSupported) {
    return <StaticTableFallback className={className} activeSlideIndex={activeSlideIndex} />;
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full max-w-[540px] mx-auto h-[290px] sm:h-[330px] md:h-[360px] flex items-center justify-center select-none pointer-events-auto cursor-default overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Deliberate, high-fidelity SVG/CSS static fallback for when WebGL is disabled or unsupported.
 * Renders the round table with two upright standing cards displaying authentic IKKA artwork.
 */
export function StaticTableFallback({
  className = "",
  activeSlideIndex = 0,
}: {
  className?: string;
  activeSlideIndex?: number;
}) {
  const fallbackCardImages = [
    "/brand/png/cards/Ikka_Card_Ace_of_Build.png",
    "/brand/png/cards/Ikka_Card_King_of_Growth.png",
    "/brand/png/cards/Ikka_Card_Queen_of_Automation.png",
    "/projects/kings-coffee-co/IMG_8551.jpg",
  ];
  const activeImage = fallbackCardImages[activeSlideIndex % fallbackCardImages.length];

  return (
    <div
      className={`relative w-full h-[290px] sm:h-[330px] md:h-[360px] flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-[88vw] max-w-[540px] aspect-[16/11] flex items-center justify-center">
        {/* Soft radial drop shadow */}
        <div className="absolute inset-x-4 bottom-2 h-20 rounded-[100%] bg-black/30 blur-2xl transform scale-y-60" />

        {/* Round table rim */}
        <div className="absolute inset-x-2 bottom-4 h-[72%] rounded-[100%] border-[8px] sm:border-[10px] border-[var(--ikka-line)] bg-[var(--ikka-felt)] shadow-2xl flex items-center justify-center overflow-hidden">
          {/* Inner felt surface */}
          <div className="w-[96%] h-[92%] rounded-[100%] border border-[var(--ikka-line)]/20 shadow-inner flex items-center justify-center relative">
            <div className="absolute inset-0 bg-radial from-white/[0.04] to-transparent rounded-[100%]" />
          </div>
        </div>

        {/* Standing Upright Cards Display */}
        <div className="relative z-10 flex items-center justify-center perspective-[1000px]">
          {/* Secondary Standing Card (Back right) */}
          <div className="w-28 h-40 sm:w-36 sm:h-50 rounded-[8px] overflow-hidden border border-[var(--ikka-line)] shadow-2xl flex items-center justify-center transform rotate-y-[-18deg] rotate-x-[-10deg] translate-x-6 -translate-y-3">
            <img
              src="/brand/png/cards/Ikka_Card_Back.png"
              alt="IKKA Card Pattern"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Hero Standing Card (Front left) */}
          <div className="w-28 h-40 sm:w-36 sm:h-50 -ml-10 rounded-[8px] overflow-hidden border border-[var(--ikka-line)] shadow-2xl flex items-center justify-center transform rotate-y-[12deg] rotate-x-[-12deg] -translate-x-4 translate-y-3 transition-all duration-300">
            <img
              src={activeImage}
              alt="IKKA Active Featured Project Card"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
