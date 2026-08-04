import { useEffect, useRef, useCallback } from "react";
import { hslToHex, hexToHsl } from "../utils/colorUtils";

// วงล้อสี HSL: มุม = Hue (เฉดสี), รัศมี = Saturation (ความอิ่มตัว)
// ความสว่าง (Lightness) คงที่ที่ 50% เพื่อให้เลือกเฉดสีบริสุทธิ์
const SIZE = 260;
const RADIUS = SIZE / 2;

export default function ColorWheel({ baseHex, onPick }) {
  const canvasRef = useRef(null);

  // วาดวงล้อสีลงบน canvas ครั้งเดียว
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const image = ctx.createImageData(SIZE, SIZE);
    const data = image.data;

    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const dx = x - RADIUS;
        const dy = y - RADIUS;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const idx = (y * SIZE + x) * 4;

        if (dist <= RADIUS) {
          let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (angle < 0) angle += 360;
          const sat = Math.min(100, (dist / RADIUS) * 100);
          const { r, g, b } = hslRgb(angle, sat, 50);
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          // ขอบวงล้อให้เนียน (anti-alias เล็กน้อย)
          data[idx + 3] = dist > RADIUS - 1.5 ? 255 * (RADIUS - dist + 1.5) : 255;
        } else {
          data[idx + 3] = 0;
        }
      }
    }
    ctx.putImageData(image, 0, 0);
  }, []);

  const pickFromEvent = useCallback(
    (e) => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const scaleX = SIZE / rect.width;
      const scaleY = SIZE / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;
      const dx = x - RADIUS;
      const dy = y - RADIUS;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > RADIUS) return;

      let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (angle < 0) angle += 360;
      const sat = Math.min(100, (dist / RADIUS) * 100);
      onPick(hslToHex({ h: Math.round(angle), s: Math.round(sat), l: 50 }));
    },
    [onPick]
  );

  // ตำแหน่ง marker จากสีฐานปัจจุบัน
  const { h, s } = hexToHsl(baseHex);
  const markerR = (s / 100) * RADIUS;
  const rad = (h * Math.PI) / 180;
  const markerX = RADIUS + markerR * Math.cos(rad);
  const markerY = RADIUS + markerR * Math.sin(rad);

  const handleDown = (e) => {
    pickFromEvent(e);
    const move = (ev) => pickFromEvent(ev);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div className="relative mx-auto" style={{ width: SIZE, maxWidth: "100%" }}>
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        onPointerDown={handleDown}
        className="w-full cursor-crosshair rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_10px_40px_-10px_rgba(0,0,0,0.8)] touch-none select-none"
        style={{ aspectRatio: "1 / 1" }}
      />
      {/* วงในตรงกลาง */}
      <div
        className="pointer-events-none absolute rounded-full border border-white/10 bg-ink/40 backdrop-blur-[1px]"
        style={{
          width: "26%",
          height: "26%",
          left: "37%",
          top: "37%",
        }}
      />
      {/* ตัวชี้ตำแหน่งสีที่เลือก */}
      <div
        className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md chroma-transition"
        style={{
          left: `${(markerX / SIZE) * 100}%`,
          top: `${(markerY / SIZE) * 100}%`,
          backgroundColor: baseHex,
        }}
      />
    </div>
  );
}

// แปลง HSL → RGB แบบ inline (เพื่อความเร็วตอนวาด pixel จำนวนมาก)
function hslRgb(h, s, l) {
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
