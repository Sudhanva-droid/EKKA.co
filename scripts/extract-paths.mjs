import fs from "fs";

const spadeSvg = fs.readFileSync("assets/Ikka_Website_Assets/svg/Ikka_Spade_Beige.svg", "utf8");
const logoSvg = fs.readFileSync("assets/Ikka_Website_Assets/svg/Ikka_Logo_Beige.svg", "utf8");

const spadeD = spadeSvg.match(/d="([^"]+)"/)?.[1] || "";
const logoD = logoSvg.match(/d="([^"]+)"/)?.[1] || "";

console.log("Spade path length:", spadeD.length);
console.log("Logo path length:", logoD.length);

fs.writeFileSync(
  "src/components/ikka/brand-paths.ts",
  `/**
 * Official IKKA Brand SVG Paths
 * Extracted directly from assets/Ikka_Website_Assets/svg/
 * Preserves exact proportions, contour coordinates, and fill-rule rules.
 */

export const IKKA_SPADE_VIEWBOX = "0 0 247 285";
export const IKKA_SPADE_PATH = "${spadeD}";

export const IKKA_LOGO_VIEWBOX = "0 0 963 299";
export const IKKA_LOGO_PATH = "${logoD}";
`
);

console.log("Wrote src/components/ikka/brand-paths.ts successfully!");
