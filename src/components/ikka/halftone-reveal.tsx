import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./halftone-reveal.css";

export interface HalftoneRevealProps {
  src: string;
  className?: string;
  style?: CSSProperties;
  fit?: "contain" | "cover";
  mode?: "duotone" | "mono" | "color";
  shape?: "dot" | "line" | "cross" | "circle";
  cellSize?: number;
  angle?: number;
  dotScale?: number;
  contrast?: number;
  revealRadius?: number;
  softness?: number;
  linger?: number;
  wander?: boolean;
  clickBurst?: boolean;
  intro?: boolean;
  paperColor?: string;
  inkColor?: string;
  accentColor?: string;
}

const MAX_BURSTS = 8;

const VERTEX_SHADER_SRC = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const MASK_FRAGMENT_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uPrevMask;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uRadius;
uniform float uSoftness;
uniform float uLinger;
uniform float uDeltaTime;
uniform float uTime;
uniform float uIntro;
uniform vec4 uBursts[8];

void main() {
  // Sample previous mask value and apply decay over linger duration
  float prev = texture(uPrevMask, vUv).r;
  float decay = exp(-uDeltaTime / max(uLinger, 0.05));
  float mask = prev * decay;

  vec2 pixelPos = vUv * uResolution;

  // Active cursor brush
  if (uPointerActive > 0.0) {
    vec2 pointerPixels = uPointer * uResolution;
    float d = length(pixelPos - pointerPixels);
    float innerR = uRadius * (1.0 - clamp(uSoftness, 0.0, 0.95));
    float brush = 1.0 - smoothstep(innerR, uRadius, d);
    mask = max(mask, brush);
  }

  // Click bursts expansion
  for (int i = 0; i < 8; i++) {
    vec4 b = uBursts[i];
    if (b.z <= 0.0) continue;
    float age = uTime - b.z;
    if (age > 0.0 && age < 1.4) {
      float progress = age / 1.4;
      float r = b.w * progress;
      vec2 burstPixels = b.xy * uResolution;
      float d = length(pixelPos - burstPixels);
      float ring = (1.0 - smoothstep(0.0, 28.0, abs(d - r))) * (1.0 - progress);
      mask = max(mask, ring);
    }
  }

  // Intro bloom from center
  if (uIntro > 0.0) {
    float maxR = length(uResolution) * 0.65;
    float introR = uIntro * maxR;
    float dCenter = length(pixelPos - (uResolution * 0.5));
    float introBrush = (1.0 - smoothstep(introR * 0.6, introR, dCenter)) * (1.0 - clamp(uTime - 0.9, 0.0, 1.0));
    mask = max(mask, introBrush);
  }

  outColor = vec4(clamp(mask, 0.0, 1.0), 0.0, 0.0, 1.0);
}`;

const VIEW_FRAGMENT_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform vec2 uResolution;
uniform sampler2D uImage;
uniform vec2 uImageResolution;
uniform sampler2D uMask;

uniform int uMode;       // 0: mono, 1: duotone, 2: color
uniform int uShape;      // 0: dot, 1: line, 2: cross, 3: circle
uniform float uCell;
uniform float uAngle;
uniform float uDotScale;
uniform float uContrast;
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform int uFit;        // 0: contain, 1: cover

vec2 mapScreenToImageUv(vec2 p, vec2 res, vec2 imgRes, int fit) {
  vec2 pNorm = p / res;
  float screenAspect = res.x / res.y;
  float imgAspect = imgRes.x / imgRes.y;
  vec2 uv;
  if (fit == 0) { // contain
    if (screenAspect > imgAspect) {
      float scale = imgAspect / screenAspect;
      uv = vec2((pNorm.x - 0.5) / scale + 0.5, pNorm.y);
    } else {
      float scale = screenAspect / imgAspect;
      uv = vec2(pNorm.x, (pNorm.y - 0.5) / scale + 0.5);
    }
  } else { // cover
    if (screenAspect > imgAspect) {
      float scale = screenAspect / imgAspect;
      uv = vec2(pNorm.x, (pNorm.y - 0.5) * scale + 0.5);
    } else {
      float scale = imgAspect / screenAspect;
      uv = vec2((pNorm.x - 0.5) * scale + 0.5, pNorm.y);
    }
  }
  return uv;
}

void main() {
  vec2 screenPos = vUv * uResolution;

  // Grid orientation
  float c = cos(uAngle);
  float s = sin(uAngle);
  mat2 rot = mat2(c, -s, s, c);
  mat2 invRot = mat2(c, s, -s, c);

  vec2 gridPos = rot * screenPos;
  vec2 cellIndex = floor(gridPos / uCell);
  vec2 cellCenterGrid = (cellIndex + 0.5) * uCell;
  vec2 cellCenterScreen = invRot * cellCenterGrid;
  vec2 cellOffset = (gridPos - cellCenterGrid) / uCell; // range [-0.5, 0.5]

  // Map to image UV coordinates
  vec2 imgUv = mapScreenToImageUv(cellCenterScreen, uResolution, uImageResolution, uFit);
  imgUv.y = 1.0 - imgUv.y; // Standard image UV orientation

  vec4 tex = vec4(0.0);
  if (imgUv.x >= 0.0 && imgUv.x <= 1.0 && imgUv.y >= 0.0 && imgUv.y <= 1.0) {
    tex = texture(uImage, imgUv);
  }

  // Calculate tonal density / coverage
  float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
  lum = clamp((lum - 0.5) * uContrast + 0.5, 0.0, 1.0);
  float inkCoverage = (1.0 - lum) * tex.a;
  float dotR = sqrt(clamp(inkCoverage, 0.0, 1.0)) * 0.5 * uDotScale;

  // Dot / Hatching Shape Formulation
  float dotMask = 0.0;
  if (uShape == 0) { // dot
    float dist = length(cellOffset);
    dotMask = 1.0 - smoothstep(dotR - 0.06, dotR + 0.06, dist);
  } else if (uShape == 1) { // line
    float dist = abs(cellOffset.y);
    dotMask = 1.0 - smoothstep(dotR - 0.06, dotR + 0.06, dist);
  } else if (uShape == 2) { // cross
    float dist = min(abs(cellOffset.x), abs(cellOffset.y));
    dotMask = 1.0 - smoothstep(dotR * 0.5 - 0.05, dotR * 0.5 + 0.05, dist);
  } else if (uShape == 3) { // circle
    float dist = abs(length(cellOffset) - dotR * 0.7);
    dotMask = 1.0 - smoothstep(0.04, 0.10, dist);
  }

  // Reveal mask sampling
  float reveal = texture(uMask, vUv).r;
  reveal = clamp(reveal, 0.0, 1.0);

  // Unrevealed state renders as a subtle, tactile print matrix
  float inkFactor = mix(dotMask * 0.38, dotMask, reveal) * tex.a;

  vec3 finalColor = uPaper;
  if (uMode == 0) { // Mono
    finalColor = mix(uPaper, uInk, inkFactor);
  } else if (uMode == 1) { // Duotone
    vec3 tone = mix(uAccent, uInk, clamp(inkCoverage * 1.35, 0.0, 1.0));
    finalColor = mix(uPaper, tone, inkFactor);
    // Subtle chromatic bloom on high reveal
    finalColor = mix(finalColor, uAccent, reveal * (1.0 - lum) * tex.a * 0.18);
  } else { // Color
    finalColor = mix(uPaper, tex.rgb, inkFactor);
  }

  outColor = vec4(finalColor, tex.a > 0.02 ? 1.0 : 0.0);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("[HalftoneReveal] Shader compile error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vert = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vert || !frag) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vert);
  gl.attachShader(prog, frag);
  gl.linkProgram(prog);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[HalftoneReveal] Program link error:", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

export function HalftoneReveal({
  src,
  className = "",
  style,
  fit = "contain",
  mode = "duotone",
  shape = "dot",
  cellSize = 6,
  angle = 45,
  dotScale = 1,
  contrast = 1.15,
  revealRadius = 150,
  softness = 0.6,
  linger = 1.2,
  wander = true,
  clickBurst = true,
  intro = true,
  paperColor = "#FAF8F5",
  inkColor = "#141312",
  accentColor = "#C96442",
}: HalftoneRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  // Runtime interaction refs
  const stateRef = useRef({
    pointerX: 0.5,
    pointerY: 0.5,
    pointerActive: 0,
    lastMoveTime: 0,
    bursts: [] as Array<{ x: number; y: number; time: number; radius: number }>,
    startTime: 0,
  });

  useEffect(() => {
    stateRef.current.startTime = performance.now() / 1000;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check WebGL2 capability
    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl2", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebGLSupported(false);
      return;
    }
    setWebGLSupported(true);

    // Compile programs
    const maskProg = createProgram(gl, VERTEX_SHADER_SRC, MASK_FRAGMENT_SRC);
    const viewProg = createProgram(gl, VERTEX_SHADER_SRC, VIEW_FRAGMENT_SRC);
    if (!maskProg || !viewProg) return;

    // Setup ping-pong textures for Mask pass (256x256 for optimal 60fps performance)
    const MASK_SIZE = 256;
    const maskTextures: WebGLTexture[] = [];
    const maskFBOs: WebGLFramebuffer[] = [];
    for (let i = 0; i < 2; i++) {
      const tex = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (tex && fbo) {
        maskTextures.push(tex);
        maskFBOs.push(fbo);
      }
    }
    if (maskTextures.length < 2 || maskFBOs.length < 2) return;

    maskTextures.forEach((tex, i) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA8,
        MASK_SIZE,
        MASK_SIZE,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      gl.bindFramebuffer(gl.FRAMEBUFFER, maskFBOs[i]!);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        tex,
        0
      );
    });

    let activeFboIndex = 0;

    // 1x1 empty fallback texture
    const emptyTexture = gl.createTexture();
    if (emptyTexture) {
      gl.bindTexture(gl.TEXTURE_2D, emptyTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
    }

    // Source image texture setup
    const imageTexture = gl.createTexture();
    if (imageTexture) {
      gl.bindTexture(gl.TEXTURE_2D, imageTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    let imageLoaded = false;
    let imageWidth = 512;
    let imageHeight = 512;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!gl) return;
      imageWidth = img.naturalWidth || 512;
      imageHeight = img.naturalHeight || 512;
      gl.bindTexture(gl.TEXTURE_2D, imageTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imageLoaded = true;
    };
    img.src = src;

    // Uniform locations - MASK
    const uPrevMaskLoc = gl.getUniformLocation(maskProg, "uPrevMask");
    const uMaskResLoc = gl.getUniformLocation(maskProg, "uResolution");
    const uPointerLoc = gl.getUniformLocation(maskProg, "uPointer");
    const uPointerActiveLoc = gl.getUniformLocation(maskProg, "uPointerActive");
    const uRadiusLoc = gl.getUniformLocation(maskProg, "uRadius");
    const uSoftnessLoc = gl.getUniformLocation(maskProg, "uSoftness");
    const uLingerLoc = gl.getUniformLocation(maskProg, "uLinger");
    const uDeltaTimeLoc = gl.getUniformLocation(maskProg, "uDeltaTime");
    const uTimeLoc = gl.getUniformLocation(maskProg, "uTime");
    const uIntroLoc = gl.getUniformLocation(maskProg, "uIntro");
    const uBurstsLoc = gl.getUniformLocation(maskProg, "uBursts");

    // Uniform locations - VIEW
    const uViewResLoc = gl.getUniformLocation(viewProg, "uResolution");
    const uImageLoc = gl.getUniformLocation(viewProg, "uImage");
    const uImgResLoc = gl.getUniformLocation(viewProg, "uImageResolution");
    const uViewMaskLoc = gl.getUniformLocation(viewProg, "uMask");
    const uModeLoc = gl.getUniformLocation(viewProg, "uMode");
    const uShapeLoc = gl.getUniformLocation(viewProg, "uShape");
    const uCellLoc = gl.getUniformLocation(viewProg, "uCell");
    const uAngleLoc = gl.getUniformLocation(viewProg, "uAngle");
    const uDotScaleLoc = gl.getUniformLocation(viewProg, "uDotScale");
    const uContrastLoc = gl.getUniformLocation(viewProg, "uContrast");
    const uPaperLoc = gl.getUniformLocation(viewProg, "uPaper");
    const uInkLoc = gl.getUniformLocation(viewProg, "uInk");
    const uAccentLoc = gl.getUniformLocation(viewProg, "uAccent");
    const uFitLoc = gl.getUniformLocation(viewProg, "uFit");

    let animationFrameId = 0;
    let lastTime = performance.now();
    let isDestroyed = false;

    // Dummy VAO required for WebGL2 core drawArrays
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const renderLoop = (now: number) => {
      if (isDestroyed || !gl || !canvas) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const t = now / 1000;
      const state = stateRef.current;

      // Ensure canvas backing matches container
      const displayW = canvas.clientWidth || 400;
      const displayH = canvas.clientHeight || 400;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.floor(displayW * dpr);
      const pixelH = Math.floor(displayH * dpr);

      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }

      // Handle wander when cursor is idle
      let activePointerX = state.pointerX;
      let activePointerY = state.pointerY;
      let isPointerActive = state.pointerActive;

      const timeSinceLastMove = (now - state.lastMoveTime) / 1000;
      if (wander && (isPointerActive === 0 || timeSinceLastMove > 0.45)) {
        activePointerX = 0.5 + 0.28 * Math.sin(t * 0.9) + 0.12 * Math.cos(t * 1.8);
        activePointerY = 0.5 + 0.28 * Math.cos(t * 0.7) + 0.12 * Math.sin(t * 1.4);
        isPointerActive = 0.85;
      }

      // Calculate intro progress
      let introFactor = 0.0;
      if (intro) {
        const age = t - state.startTime;
        if (age < 1.4) {
          introFactor = Math.min(age / 1.0, 1.0);
        }
      }

      // ───────────────────────────────────────────────
      // PASS 1: Render MASK into ping-pong framebuffer
      // ───────────────────────────────────────────────
      const readIndex = activeFboIndex;
      const writeIndex = 1 - activeFboIndex;
      activeFboIndex = writeIndex;

      gl.bindFramebuffer(gl.FRAMEBUFFER, maskFBOs[writeIndex] ?? null);
      gl.viewport(0, 0, MASK_SIZE, MASK_SIZE);

      gl.useProgram(maskProg);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, maskTextures[readIndex] ?? null);
      gl.uniform1i(uPrevMaskLoc, 0);

      gl.uniform2f(uMaskResLoc, MASK_SIZE, MASK_SIZE);
      gl.uniform2f(uPointerLoc, activePointerX, activePointerY);
      gl.uniform1f(uPointerActiveLoc, isPointerActive);
      gl.uniform1f(uRadiusLoc, (revealRadius / Math.max(displayW, displayH)) * MASK_SIZE);
      gl.uniform1f(uSoftnessLoc, softness);
      gl.uniform1f(uLingerLoc, linger);
      gl.uniform1f(uDeltaTimeLoc, dt);
      gl.uniform1f(uTimeLoc, t);
      gl.uniform1f(uIntroLoc, introFactor);

      // Pack active bursts array
      const burstData = new Float32Array(32);
      for (let i = 0; i < MAX_BURSTS; i++) {
        const b = state.bursts[i];
        if (b) {
          burstData[i * 4 + 0] = b.x;
          burstData[i * 4 + 1] = b.y;
          burstData[i * 4 + 2] = b.time;
          burstData[i * 4 + 3] = (b.radius / Math.max(displayW, displayH)) * MASK_SIZE;
        } else {
          burstData[i * 4 + 2] = -1.0;
        }
      }
      gl.uniform4fv(uBurstsLoc, burstData);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // ───────────────────────────────────────────────
      // PASS 2: Render Halftone VIEW to screen canvas
      // ───────────────────────────────────────────────
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, pixelW, pixelH);

      gl.useProgram(viewProg);

      gl.uniform2f(uViewResLoc, pixelW, pixelH);

      // Bind image texture
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, imageLoaded && imageTexture ? imageTexture : (emptyTexture ?? null));
      gl.uniform1i(uImageLoc, 0);
      gl.uniform2f(uImgResLoc, imageWidth, imageHeight);

      // Bind newly computed mask
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, maskTextures[writeIndex] ?? null);
      gl.uniform1i(uViewMaskLoc, 1);

      // Uniform configurations
      const modeMap = { mono: 0, duotone: 1, color: 2 };
      const shapeMap = { dot: 0, line: 1, cross: 2, circle: 3 };

      gl.uniform1i(uModeLoc, modeMap[mode] ?? 1);
      gl.uniform1i(uShapeLoc, shapeMap[shape] ?? 0);
      gl.uniform1f(uCellLoc, cellSize * dpr);
      gl.uniform1f(uAngleLoc, (angle * Math.PI) / 180);
      gl.uniform1f(uDotScaleLoc, dotScale);
      gl.uniform1f(uContrastLoc, contrast);

      const paperRgb = hexToRgb(paperColor);
      const inkRgb = hexToRgb(inkColor);
      const accentRgb = hexToRgb(accentColor);

      gl.uniform3f(uPaperLoc, paperRgb[0], paperRgb[1], paperRgb[2]);
      gl.uniform3f(uInkLoc, inkRgb[0], inkRgb[1], inkRgb[2]);
      gl.uniform3f(uAccentLoc, accentRgb[0], accentRgb[1], accentRgb[2]);
      gl.uniform1i(uFitLoc, fit === "cover" ? 1 : 0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    // Event handlers
    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      stateRef.current.pointerX = Math.max(0, Math.min(1, x));
      stateRef.current.pointerY = Math.max(0, Math.min(1, y));
      stateRef.current.pointerActive = 1.0;
      stateRef.current.lastMoveTime = performance.now();
    };

    const handlePointerLeave = () => {
      stateRef.current.pointerActive = 0.0;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!clickBurst) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const nowSec = performance.now() / 1000;

      const bursts = stateRef.current.bursts;
      bursts.push({ x, y, time: nowSec, radius: 260 });
      if (bursts.length > MAX_BURSTS) bursts.shift();
    };

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointerdown", handlePointerDown);

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointerdown", handlePointerDown);

      if (gl) {
        maskTextures.forEach((t) => gl!.deleteTexture(t));
        maskFBOs.forEach((f) => gl!.deleteFramebuffer(f));
        if (imageTexture) gl.deleteTexture(imageTexture);
        if (emptyTexture) gl.deleteTexture(emptyTexture);
        gl.deleteProgram(maskProg);
        gl.deleteProgram(viewProg);
        gl.deleteVertexArray(vao);
      }
    };
  }, [
    src,
    fit,
    mode,
    shape,
    cellSize,
    angle,
    dotScale,
    contrast,
    revealRadius,
    softness,
    linger,
    wander,
    clickBurst,
    intro,
    paperColor,
    inkColor,
    accentColor,
  ]);

  if (webGLSupported === false) {
    return (
      <div className={`halftone-reveal ${className}`} style={style}>
        <img
          src={src}
          alt="EKKA Ace Emblem"
          className="halftone-reveal-canvas object-contain pointer-events-none drop-shadow-2xl"
          loading="eager"
        />
      </div>
    );
  }

  return (
    <div className={`halftone-reveal ${className}`} style={style}>
      <canvas ref={canvasRef} className="halftone-reveal-canvas" aria-label="Interactive EKKA Ace Emblem" />
    </div>
  );
}
