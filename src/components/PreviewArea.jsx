import { Heart, Star, Play, ShoppingBag, Bell, Check } from "lucide-react";
import { readableTextColor, hexToHsl, hslToHex } from "../utils/colorUtils";

// พื้นที่แสดงตัวอย่างแบบเรียลไทม์
// ทุกองค์ประกอบดึงสีจาก roles: primary (หลัก) / secondary (รอง) / accent (เน้น)
export default function PreviewArea({ roles }) {
  const { primary, secondary, accent } = roles;
  const onPrimary = readableTextColor(primary);
  const onAccent = readableTextColor(accent);

  // สร้างเฉดเข้ม/อ่อนของสีหลักไว้ทำ gradient พื้นหลัง
  const pHsl = hexToHsl(primary);
  const primaryDeep = hslToHex({
    h: pHsl.h,
    s: pHsl.s,
    l: Math.max(6, pHsl.l - 24),
  });

  return (
    <div className="thin-scroll flex h-full flex-col gap-6 overflow-y-auto p-5 sm:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white">ตัวอย่างการใช้งานจริง</h2>
          <p className="text-[11px] text-neutral-500">
            Real-time Preview · ปรับสีด้านซ้ายแล้วดูผลทันที
          </p>
        </div>
        <LegendChips roles={roles} />
      </div>

      <div className="grid flex-1 gap-6 lg:grid-cols-2">
        {/* ---------- การ์ด UI แอปพลิเคชัน ---------- */}
        <div
          className="chroma-transition flex flex-col overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
          style={{
            background: `linear-gradient(160deg, ${primary}, ${primaryDeep})`,
          }}
        >
          <div className="flex items-center justify-between p-5" style={{ color: onPrimary }}>
            <div className="flex items-center gap-2">
              <div
                className="grid h-9 w-9 place-items-center rounded-xl chroma-transition"
                style={{ backgroundColor: accent, color: onAccent }}
              >
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="font-bold tracking-tight">Nova Store</span>
            </div>
            <Bell className="h-5 w-5 opacity-80" />
          </div>

          <div className="px-5 pb-2" style={{ color: onPrimary }}>
            <p className="text-xs uppercase tracking-widest opacity-70">
              สินค้าแนะนำประจำสัปดาห์
            </p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight">
              หูฟังไร้สาย
              <br />
              Aura Pro Max
            </h3>
          </div>

          {/* surface การ์ดย่อย ใช้สีรอง */}
          <div className="mt-3 p-5">
            <div
              className="chroma-transition rounded-2xl p-4 shadow-lg"
              style={{
                backgroundColor: secondary,
                color: readableTextColor(secondary),
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs opacity-70">ราคาพิเศษ</p>
                  <p className="text-xl font-bold">฿ 3,290</p>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-semibold">4.9</span>
                </div>
              </div>

              <button
                className="chroma-transition mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow-md"
                style={{ backgroundColor: accent, color: onAccent }}
              >
                <Play className="h-4 w-4 fill-current" />
                ซื้อเลย · Add to cart
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between" style={{ color: onPrimary }}>
              <div className="flex items-center gap-3 text-sm opacity-90">
                <span className="flex items-center gap-1">
                  <Heart className="h-4 w-4" /> 1.2k
                </span>
                <span className="flex items-center gap-1">
                  <Check className="h-4 w-4" /> ของแท้
                </span>
              </div>
              <div className="flex gap-1.5">
                <Dot color={accent} />
                <Dot color={secondary} />
                <Dot color={onPrimary} faded />
              </div>
            </div>
          </div>
        </div>

        {/* ---------- โปสเตอร์ / Typography ---------- */}
        <div className="flex flex-col gap-6">
          <div
            className="chroma-transition relative flex-1 overflow-hidden rounded-3xl border border-white/10 p-7 shadow-2xl"
            style={{ backgroundColor: secondary, color: readableTextColor(secondary) }}
          >
            <span
              className="chroma-transition inline-block rounded-full px-3 py-1 text-xs font-bold"
              style={{ backgroundColor: accent, color: onAccent }}
            >
              NEW SEASON
            </span>
            <h3 className="mt-4 text-4xl font-black leading-none tracking-tight">
              ทฤษฎีสี
              <br />
              <span style={{ color: primary }} className="chroma-transition">
                สร้างแบรนด์
              </span>
            </h3>
            <p className="mt-3 max-w-[26ch] text-sm opacity-75">
              การเลือกใช้สีหลัก สีรอง และสีเน้นอย่างเหมาะสม
              ช่วยสื่อสารอารมณ์ของงานออกแบบได้ทันที
            </p>

            <div className="mt-6 flex gap-2">
              <button
                className="chroma-transition rounded-lg px-4 py-2 text-sm font-bold"
                style={{ backgroundColor: primary, color: onPrimary }}
              >
                เริ่มต้น
              </button>
              <button
                className="chroma-transition rounded-lg border-2 px-4 py-2 text-sm font-bold"
                style={{ borderColor: accent, color: readableTextColor(secondary) }}
              >
                เรียนรู้เพิ่ม
              </button>
            </div>

            {/* วงกลมตกแต่งใช้สีเน้น */}
            <div
              className="chroma-transition pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full opacity-40 blur-md"
              style={{ backgroundColor: accent }}
            />
          </div>

          {/* แถบตัวอย่างปุ่ม / state สี */}
          <div className="chroma-transition rounded-3xl border border-white/10 bg-panel p-5">
            <p className="mb-3 text-xs font-semibold text-neutral-400">
              องค์ประกอบ UI · Buttons & Badges
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <MiniBtn bg={primary} text={onPrimary} label="Primary" />
              <MiniBtn bg={secondary} text={readableTextColor(secondary)} label="Secondary" />
              <MiniBtn bg={accent} text={onAccent} label="Accent" />
              <span
                className="chroma-transition rounded-full border-2 px-3 py-1.5 text-xs font-bold"
                style={{ borderColor: accent, color: accent }}
              >
                Outline
              </span>
              <span
                className="chroma-transition rounded-full px-3 py-1.5 text-xs font-bold"
                style={{ backgroundColor: `${accent}22`, color: accent }}
              >
                Soft
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- ชิ้นส่วนย่อย ---------- */

function LegendChips({ roles }) {
  const items = [
    { key: "primary", label: "หลัก" },
    { key: "secondary", label: "รอง" },
    { key: "accent", label: "เน้น" },
  ];
  return (
    <div className="hidden gap-2 sm:flex">
      {items.map((it) => (
        <div
          key={it.key}
          className="flex items-center gap-1.5 rounded-full border border-edge bg-panel px-2.5 py-1"
        >
          <span
            className="h-3 w-3 rounded-full chroma-transition"
            style={{ backgroundColor: roles[it.key] }}
          />
          <span className="text-[11px] text-neutral-400">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

function MiniBtn({ bg, text, label }) {
  return (
    <button
      className="chroma-transition rounded-full px-3.5 py-1.5 text-xs font-bold shadow"
      style={{ backgroundColor: bg, color: text }}
    >
      {label}
    </button>
  );
}

function Dot({ color, faded }) {
  return (
    <span
      className="chroma-transition h-2 w-2 rounded-full"
      style={{ backgroundColor: color, opacity: faded ? 0.4 : 1 }}
    />
  );
}
