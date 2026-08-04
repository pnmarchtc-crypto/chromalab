// ============================================================
// ChromaLab · colorUtils.js
// ทฤษฎีสี: การแปลงค่าสี, การสร้างชุดสี, และการจำลอง CMYK gamut
// ============================================================

const clamp = (v, min = 0, max = 255) => Math.min(max, Math.max(min, v));

// ---------- HEX <-> RGB ----------
export function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }) {
  const toHex = (c) => clamp(Math.round(c)).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

// ---------- RGB <-> HSL ----------
export function rgbToHsl({ r, g, b }) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
  }
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s: +(s * 100).toFixed(1), l: +(l * 100).toFixed(1) };
}

export function hslToRgb({ h, s, l }) {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

export const hexToHsl = (hex) => rgbToHsl(hexToRgb(hex));
export const hslToHex = (hsl) => rgbToHex(hslToRgb(hsl));

// ---------- RGB <-> CMYK ----------
export function rgbToCmyk({ r, g, b }) {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const k = 1 - Math.max(rr, gg, bb);
  if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
  const c = (1 - rr - k) / (1 - k);
  const m = (1 - gg - k) / (1 - k);
  const y = (1 - bb - k) / (1 - k);
  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100),
  };
}

// ============================================================
// การจำลอง CMYK Gamut (ตรรกะอย่างง่ายเพื่อการเรียนรู้)
// จอ RGB แสดงสีสว่างจัด/สดจัดได้มากกว่าที่หมึกพิมพ์ CMYK ทำได้
// เราจึงเตือนเมื่อสีมีความอิ่มตัวสูงและสว่าง (นอกขอบเขตการพิมพ์)
// ============================================================
export function checkCmykGamut(rgb) {
  const { h, s, l } = rgbToHsl(rgb);

  // ช่วงสีที่หมึกพิมพ์มักทำได้ไม่ถึง: เขียว/ฟ้า/ฟ้าอมเขียวที่สดและสว่าง
  const inTrickyHue = h >= 90 && h <= 260; // green → cyan → blue
  const veryVivid = s >= 80 && l >= 42 && l <= 78;
  const neon = s >= 92 && l >= 45 && l <= 60; // นีออนสดจัดทุกโทน

  let level = "safe"; // safe | caution | out
  let message = "สีนี้อยู่ในขอบเขตการพิมพ์ CMYK (พิมพ์ได้ใกล้เคียงจอ)";

  if (neon || (veryVivid && inTrickyHue)) {
    level = "out";
    message =
      "⚠️ สีนี้อาจอยู่นอกขอบเขต CMYK — เมื่อพิมพ์จริงจะดูหม่นและอิ่มตัวน้อยกว่าบนจอ";
  } else if (s >= 70 && l >= 40 && l <= 70) {
    level = "caution";
    message = "สีค่อนข้างสด — ควรตรวจ proof ก่อนพิมพ์จริง เพราะอาจเพี้ยนเล็กน้อย";
  }

  return { level, message, cmyk: rgbToCmyk(rgb) };
}

// ============================================================
// ตัวสร้างชุดสี (Color Scheme Generator)
// ทุกฟังก์ชันรับ hex สีฐาน แล้วคืน array ของ hex
// ============================================================
const rotate = (h, deg) => (((h + deg) % 360) + 360) % 360;

export function generateScheme(baseHex, type) {
  const { h, s, l } = hexToHsl(baseHex);

  switch (type) {
    case "monochromatic":
      // สีเดียว ปรับความสว่าง/ความอิ่มตัว
      return [
        hslToHex({ h, s: clampPct(s * 0.55), l: clampPct(l + 28) }),
        hslToHex({ h, s, l: clampPct(l + 12) }),
        baseHex.toUpperCase(),
        hslToHex({ h, s, l: clampPct(l - 14) }),
        hslToHex({ h, s: clampPct(s * 0.8), l: clampPct(l - 28) }),
      ];

    case "complementary":
      // สีคู่ตรงข้าม (180°)
      return [
        hslToHex({ h, s, l: clampPct(l + 14) }),
        baseHex.toUpperCase(),
        hslToHex({ h, s: clampPct(s * 0.7), l: clampPct(l - 18) }),
        hslToHex({ h: rotate(h, 180), s, l }),
        hslToHex({ h: rotate(h, 180), s, l: clampPct(l - 16) }),
      ];

    case "analogous":
      // สีข้างเคียง (±30°)
      return [
        hslToHex({ h: rotate(h, -60), s, l }),
        hslToHex({ h: rotate(h, -30), s, l }),
        baseHex.toUpperCase(),
        hslToHex({ h: rotate(h, 30), s, l }),
        hslToHex({ h: rotate(h, 60), s, l }),
      ];

    case "triadic":
      // สามเส้า (120°)
      return [
        baseHex.toUpperCase(),
        hslToHex({ h, s: clampPct(s * 0.65), l: clampPct(l + 18) }),
        hslToHex({ h: rotate(h, 120), s, l }),
        hslToHex({ h: rotate(h, 240), s, l }),
        hslToHex({ h: rotate(h, 120), s, l: clampPct(l - 16) }),
      ];

    default:
      return [baseHex.toUpperCase()];
  }
}

const clampPct = (v) => Math.min(100, Math.max(0, v));

// ---------- ตัวช่วยด้าน UI ----------
// เลือกสีตัวอักษร (ดำ/ขาว) ให้อ่านง่ายบนพื้นหลังที่กำหนด
export function readableTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  // ความสว่างเชิงการรับรู้ (relative luminance แบบง่าย)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#121212" : "#ffffff";
}

export const SCHEME_LABELS = {
  monochromatic: { th: "โทนสีเดียว", en: "Monochromatic", angle: "ปรับความสว่าง" },
  complementary: { th: "สีคู่ตรงข้าม", en: "Complementary", angle: "180°" },
  analogous: { th: "สีข้างเคียง", en: "Analogous", angle: "±30°" },
  triadic: { th: "สีสามเส้า", en: "Triadic", angle: "120°" },
};
