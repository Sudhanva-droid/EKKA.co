import { prepareShader } from "@vgpu/wgsl/prepare";
import fs from "node:fs";

const code = fs.readFileSync("src/components/ikka/grainient.tsx", "utf8");

function extractBetween(src, startStr, endStr) {
  const i = src.indexOf(startStr);
  if (i === -1) return null;
  const j = src.indexOf(endStr, i + startStr.length);
  return src.slice(i + startStr.length, j);
}

const noise = extractBetween(code, "const NOISE_WGSL = `", "`;");
let sceneWgsl = extractBetween(code, "const SCENE_SHADER = `", "`;");
sceneWgsl = sceneWgsl
  .replace("${NOISE_WGSL}", noise)
  .replace("${INTRO_END.toFixed(2)}", "1.66")
  .replace("${INTRO_WARP.toFixed(2)}", "0.30")
  .replace("${INTRO_JITTER.toFixed(2)}", "0.16")
  .replace("${INTRO_BAND.toFixed(2)}", "0.20");

const blurWgsl = extractBetween(code, "const BLUR_SHADER = `", "`;");
const compWgsl = extractBetween(code, "const COMPOSITE_SHADER = `", "`;");

try {
  const pScene = prepareShader(sceneWgsl);
  console.log("SCENE OK! Entrypoints:", pScene.reflection?.entryPoints);
} catch (e) {
  console.error("SCENE ERR:", e);
}

try {
  const pBlur = prepareShader(blurWgsl);
  console.log("BLUR OK! Entrypoints:", pBlur.reflection?.entryPoints);
} catch (e) {
  console.error("BLUR ERR:", e);
}

try {
  const pComp = prepareShader(compWgsl);
  console.log("COMP OK! Entrypoints:", pComp.reflection?.entryPoints);
} catch (e) {
  console.error("COMP ERR:", e);
}
