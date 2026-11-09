import type * as ThreeType from "three";

export interface CardChapterData {
  rank: string;
  suit: string;
  kicker: string;
  title: string;
  subtitle: string;
  items: Array<{ label: string; detail?: string; metric?: string }>;
  actionText: string;
}

export const CHAPTER_CARDS_DATA: CardChapterData[] = [
  {
    rank: "A",
    suit: "♠",
    kicker: "01 / WHO WE ARE",
    title: "Platforms · Brands · Content",
    subtitle:
      "IKKA partners directly with founders to build high-performance web platforms, viral video production, and enduring brand identities.",
    items: [
      { label: "Bespoke Web Platforms", detail: "Fast, resilient digital flagships" },
      { label: "Viral Social & Video", detail: "Short-form reels & campaign media" },
      { label: "Brand Identity Systems", detail: "Distinct visual & verbal voice" },
      { label: "Growth & Performance", detail: "SEO, conversion & paid acquisition" },
    ],
    actionText: "What we do ↓",
  },
  {
    rank: "K",
    suit: "♠",
    kicker: "02 / WHAT WE DO",
    title: "Six Disciplines, Zero Bloat",
    subtitle:
      "Every capability you need to capture attention and convert visitors into clients, delivered by senior specialists.",
    items: [
      { label: "01 · Websites & Web Apps", detail: "Next.js, Three.js, React" },
      { label: "02 · Viral Video & Reels", detail: "Cinematic, founder-led edits" },
      { label: "03 · Brand Identity", detail: "Design systems & guidelines" },
      { label: "04 · Search & SEO", detail: "Organic authority & positioning" },
      { label: "05 · Ads & Paid Media", detail: "High-ROI paid funnels" },
      { label: "06 · Cloud Architecture", detail: "Scalable backend systems" },
    ],
    actionText: "Our work ↓",
  },
  {
    rank: "Q",
    suit: "♠",
    kicker: "03 / OUR WORK",
    title: "Proven Impact in the Wild",
    subtitle:
      "Real business results shipped for boutique travel, hospitality, and founder-led digital platforms.",
    items: [
      {
        label: "Memora Vacations",
        detail: "Luxury Travel Experience · 20 destination pages",
        metric: "+140% bookings",
      },
      {
        label: "Dyu Art Cafe",
        detail: "Hospitality & Cafe Portal · Interactive menu",
        metric: "+310% traffic",
      },
      {
        label: "Flagship Systems",
        detail: "Founder Stealth Platforms · Bespoke web app",
        metric: "100/100 perf",
      },
    ],
    actionText: "Contact us ↓",
  },
  {
    rank: "J",
    suit: "♠",
    kicker: "04 / CONTACT US",
    title: "Take Your Place at the Table",
    subtitle:
      "One transparent sprint roadmap, timeline, and fixed price with zero agency guesswork.",
    items: [
      { label: "01 Understand", detail: "Immersion & strategic sprint scoping" },
      { label: "02 Plan", detail: "Architecture, design system & prototypes" },
      { label: "03 Build", detail: "High-fidelity development & polish" },
      { label: "04 Grow", detail: "Launch, viral distribution & ongoing ROI" },
    ],
    actionText: "Send an enquiry →",
  },
];

/**
 * Creates high-resolution procedural canvas textures for the 4 physical playing cards.
 * Typography and design are drawn directly onto the card face texture at 1600 x 2400 resolution,
 * matching the physical card geometry with zero clipping or floating DOM panels.
 */
export function createPhysicalCardFrontTexture(
  THREE: typeof ThreeType,
  chapterIdx: number,
): ThreeType.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 2400;
  const ctx = canvas.getContext("2d")!;
  const data = CHAPTER_CARDS_DATA[chapterIdx] || CHAPTER_CARDS_DATA[0]!;

  // 1. Crisp fine-linen cardstock background
  ctx.fillStyle = "#fdfbf7";
  ctx.fillRect(0, 0, 1600, 2400);

  // 2. Tactile fine linen weave texture
  ctx.fillStyle = "rgba(180, 155, 125, 0.045)";
  for (let i = 0; i < 1600; i += 8) {
    ctx.fillRect(i, 0, 1, 2400);
  }
  for (let j = 0; j < 2400; j += 8) {
    ctx.fillRect(0, j, 1600, 1);
  }

  // 3. Dual embossed card borders: Gold leaf outer, terracotta lacquer inner
  ctx.strokeStyle = "#c8b394";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, 1504, 2304);

  ctx.strokeStyle = "rgba(184, 76, 24, 0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 72, 1456, 2256);

  // Ornamental corner accents
  const drawCornerBracket = (x: number, y: number, dx: number, dy: number) => {
    ctx.strokeStyle = "#b84c18";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 28);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 28, y);
    ctx.stroke();
  };
  drawCornerBracket(88, 88, 1, 1);
  drawCornerBracket(1512, 88, -1, 1);
  drawCornerBracket(88, 2312, 1, -1);
  drawCornerBracket(1512, 2312, -1, -1);

  // 4. Playing card corner indices (Top-left & Bottom-right inverted)
  ctx.fillStyle = "#0c0805";
  ctx.font = "bold 130px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(data.rank, 120, 220);
  ctx.fillStyle = "#b84c18";
  ctx.font = "110px serif";
  ctx.fillText(data.suit, 122, 330);

  ctx.save();
  ctx.translate(1480, 2180);
  ctx.rotate(Math.PI);
  ctx.fillStyle = "#0c0805";
  ctx.font = "bold 130px Inter, sans-serif";
  ctx.fillText(data.rank, 0, 0);
  ctx.fillStyle = "#b84c18";
  ctx.font = "110px serif";
  ctx.fillText(data.suit, 2, 110);
  ctx.restore();

  // 5. Chapter Header Tag
  ctx.fillStyle = "#b84c18";
  ctx.font = "bold 44px 'Courier New', Courier, monospace";
  ctx.textAlign = "center";
  ctx.fillText(data.kicker, 800, 230);

  // Thin separator rule below kicker
  ctx.strokeStyle = "rgba(200, 179, 148, 0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(480, 265);
  ctx.lineTo(1120, 265);
  ctx.stroke();

  // 6. Large High-Contrast Display Heading
  ctx.fillStyle = "#0c0805";
  ctx.font = "bold 78px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(data.title, 800, 370);

  // 7. Concise Description Body Copy
  ctx.fillStyle = "#2c2017";
  ctx.font = "500 40px Inter, sans-serif";
  const descWords = data.subtitle.split(" ");
  const descLines: string[] = [];
  let currentLine = "";
  const maxDescWidth = 1200;

  for (const word of descWords) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxDescWidth) {
      descLines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) descLines.push(currentLine);

  let descY = 460;
  for (const line of descLines) {
    ctx.fillText(line, 800, descY);
    descY += 58;
  }

  // 8. Structured Content Cards / Pillars / Items
  const contentStartY = descY + 40;

  if (chapterIdx === 0) {
    // Chapter 1: 4 Large Capability Badges
    const itemHeight = 160;
    const itemGap = 28;
    data.items.forEach((item, idx) => {
      const y = contentStartY + idx * (itemHeight + itemGap);

      // Pill container
      ctx.fillStyle = "#f6f0e6";
      ctx.beginPath();
      ctx.roundRect(220, y, 1160, itemHeight, 24);
      ctx.fill();
      ctx.strokeStyle = "#e0d0bc";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Left terracotta emblem bullet
      ctx.fillStyle = "#b84c18";
      ctx.font = "40px serif";
      ctx.textAlign = "left";
      ctx.fillText("♠", 270, y + itemHeight / 2 + 12);

      // Title
      ctx.fillStyle = "#0c0805";
      ctx.font = "bold 46px Inter, sans-serif";
      ctx.fillText(item.label, 340, y + 68);

      // Detail
      ctx.fillStyle = "#5c4838";
      ctx.font = "400 34px Inter, sans-serif";
      ctx.fillText(item.detail || "", 340, y + 118);
    });
  } else if (chapterIdx === 1) {
    // Chapter 2: 6 Disciplines in 2-Column Grid
    const colWidth = 560;
    const colGap = 40;
    const rowHeight = 190;
    const rowGap = 24;

    data.items.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 220 + col * (colWidth + colGap);
      const y = contentStartY + row * (rowHeight + rowGap);

      ctx.fillStyle = "#f6f0e6";
      ctx.beginPath();
      ctx.roundRect(x, y, colWidth, rowHeight, 20);
      ctx.fill();
      ctx.strokeStyle = "#e0d0bc";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#0c0805";
      ctx.font = "bold 38px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(item.label, x + 36, y + 66);

      ctx.fillStyle = "#5c4838";
      ctx.font = "400 32px Inter, sans-serif";
      ctx.fillText(item.detail || "", x + 36, y + 120);

      // Subtle indicator
      ctx.fillStyle = "#b84c18";
      ctx.font = "bold 26px 'Courier New', monospace";
      ctx.fillText("→ ACTIVE", x + 36, y + 158);
    });
  } else if (chapterIdx === 2) {
    // Chapter 3: 3 Detailed Case Studies with Metrics
    const cardHeight = 220;
    const cardGap = 32;

    data.items.forEach((item, idx) => {
      const y = contentStartY + idx * (cardHeight + cardGap);

      ctx.fillStyle = "#f6f0e6";
      ctx.beginPath();
      ctx.roundRect(220, y, 1160, cardHeight, 24);
      ctx.fill();
      ctx.strokeStyle = "#e0d0bc";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Client name
      ctx.fillStyle = "#0c0805";
      ctx.font = "bold 48px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(item.label, 270, y + 74);

      // Detail scope
      ctx.fillStyle = "#5c4838";
      ctx.font = "400 34px Inter, sans-serif";
      ctx.fillText(item.detail || "", 270, y + 130);

      // Key metric badge on right
      if (item.metric) {
        ctx.fillStyle = "#b84c18";
        ctx.beginPath();
        ctx.roundRect(970, y + 42, 360, 68, 16);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 34px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(item.metric, 1150, y + 88);
      }

      ctx.fillStyle = "#8a705b";
      ctx.font = "bold 28px 'Courier New', monospace";
      ctx.textAlign = "left";
      ctx.fillText("CLIENT CASE STUDY · SHIPPED PRODUCTION", 270, y + 182);
    });
  } else {
    // Chapter 4: 4-Step Sprint Model & Direct Contact Card
    const stepHeight = 135;
    const stepGap = 20;

    data.items.forEach((item, idx) => {
      const y = contentStartY + idx * (stepHeight + stepGap);

      ctx.fillStyle = "#f6f0e6";
      ctx.beginPath();
      ctx.roundRect(220, y, 1160, stepHeight, 18);
      ctx.fill();
      ctx.strokeStyle = "#e0d0bc";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#b84c18";
      ctx.font = "bold 40px 'Courier New', monospace";
      ctx.textAlign = "left";
      ctx.fillText(item.label, 270, y + 62);

      ctx.fillStyle = "#3c2a1c";
      ctx.font = "500 34px Inter, sans-serif";
      ctx.fillText(item.detail || "", 270, y + 104);
    });

    // Studio Contact Callout Box
    const boxY = contentStartY + 4 * (stepHeight + stepGap) + 10;
    ctx.fillStyle = "#22130a";
    ctx.beginPath();
    ctx.roundRect(220, boxY, 1160, 160, 24);
    ctx.fill();
    ctx.strokeStyle = "#c4551b";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 44px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("hello@ikka.agency", 800, boxY + 66);

    ctx.fillStyle = "#e09f7a";
    ctx.font = "500 32px Inter, sans-serif";
    ctx.fillText("DIRECT FOUNDER CHANNEL · FIXED ROADMAP & TIMELINE", 800, boxY + 118);
  }

  // 9. Card Footer: Studio Seal & Action Cue
  ctx.strokeStyle = "rgba(200, 179, 148, 0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(300, 2140);
  ctx.lineTo(1300, 2140);
  ctx.stroke();

  ctx.fillStyle = "#8a705b";
  ctx.font = "bold 34px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("IKKA · THE SALON", 800, 2210);

  ctx.fillStyle = "#b84c18";
  ctx.font = "bold 30px 'Courier New', monospace";
  ctx.fillText(`[ ${data.actionText.toUpperCase()} ]`, 800, 2265);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

export function createPhysicalCardBackTexture(THREE: typeof ThreeType): ThreeType.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 2400;
  const ctx = canvas.getContext("2d")!;

  // Deep felt mahogany background
  ctx.fillStyle = "#1e1108";
  ctx.fillRect(0, 0, 1600, 2400);

  // Outer gold rim
  ctx.strokeStyle = "#c4551b";
  ctx.lineWidth = 14;
  ctx.strokeRect(48, 48, 1504, 2304);

  // Diamond lattice pattern
  ctx.strokeStyle = "rgba(219, 202, 169, 0.18)";
  ctx.lineWidth = 3.5;
  for (let x = -800; x < 2400; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 1400, 2400);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 1400, 0);
    ctx.lineTo(x, 2400);
    ctx.stroke();
  }

  // Center medallion
  ctx.fillStyle = "#140a04";
  ctx.beginPath();
  ctx.arc(800, 1200, 240, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#df6f30";
  ctx.lineWidth = 8;
  ctx.stroke();

  // Spade icon
  ctx.fillStyle = "#df6f30";
  ctx.font = "200px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("♠", 800, 1200);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}
