import { useState, useMemo } from "react";
import {
  Sliders,
  Wand2,
  Pipette,
  AlertTriangle,
  CheckCircle2,
  Info,
  Sparkles,
} from "lucide-react";
import ColorWheel from "./ColorWheel";
import {
  hexToRgb,
  rgbToHex,
  generateScheme,
  checkCmykGamut,
  readableTextColor,
  SCHEME_LABELS,
} from "../utils/colorUtils";

const ROLE_META = {
  primary: { th: "สีหลัก", en: "Primary" },
  secondary: { th: "สีรอง", en: "Secondary" },
  accent: { th: "สีเน้น", en: "Accent" },
};

const CHANNELS = [
  { key: "r", label: "R", track: "linear-gradient(90deg,#000,#ff2d2d)" },
  { key: "g", label: "G", track: "linear-gradient(90deg,#000,#2dff5a)" },
  { key: "b", label: "B", track: "linear-gradient(90deg,#000,#2d6bff)" },
];

export default function ColorControls({
  baseHex,
  onBaseChange,
  roles,
  activeRole,
  onActiveRoleChange,
  onAssign,
  onApplyScheme,
}) {
  const [schemeType, setSchemeType] = useState("complementary");

  const rgb = useMemo(() => hexToRgb(baseHex), [baseHex]);
  const gamut = useMemo(() => checkCmykGamut(rgb), [rgb]);
  const scheme = useMemo(
    () => generateScheme(baseHex, schemeType),
    [baseHex, schemeType]
  );

  const setChannel = (key, value) => {
    const next = { ...rgb, [key]: Number(value) };
    onBaseChange(rgbToHex(next));
  };

  return (
    <div className="thin-scroll flex h-full flex-col gap-6 overflow-y-auto p-5 sm:p-6">
      {/* ============ 1) วงล้อสี ============ */}
      <section>
        <SectionTitle icon={Pipette} title="วงล้อสี" subtitle="Color Wheel · คลิกหรือลากเพื่อเลือกสีฐาน" />
        <ColorWheel baseHex={baseHex} onPick={onBaseChange} />

        <div className="mt-4 flex items-center justify-center gap-3">
          <div
            className="h-12 w-12 rounded-xl border border-white/10 shadow-inner chroma-transition"
            style={{ backgroundColor: baseHex }}
          />
          <div className="text-center">
            <p className="font-mono text-lg font-semibold tracking-wider text-white">
              {baseHex}
            </p>
            <p className="text-xs text-neutral-500">สีฐานที่กำลังเลือก</p>
          </div>
          <label className="relative cursor-pointer">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-edge bg-panel-soft text-neutral-300 transition hover:border-neutral-500 hover:text-white">
              <Pipette className="h-5 w-5" />
            </span>
            <input
              type="color"
              value={baseHex}
              onChange={(e) => onBaseChange(e.target.value.toUpperCase())}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
        </div>
      </section>

      <Divider />

      {/* ============ 2) RGB Sliders + CMYK Gamut ============ */}
      <section>
        <SectionTitle
          icon={Sliders}
          title="RGB & CMYK Simulator"
          subtitle="ปรับค่าแสง RGB แล้วดูค่า Hex + ตรวจขอบเขตการพิมพ์"
        />

        <div className="space-y-4">
          {CHANNELS.map((ch) => (
            <div key={ch.key}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-300">
                  {ch.label}
                  <span className="ml-1 font-normal text-neutral-500">
                    ({ch.label === "R" ? "แดง" : ch.label === "G" ? "เขียว" : "น้ำเงิน"})
                  </span>
                </span>
                <span className="font-mono text-neutral-400">{rgb[ch.key]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={rgb[ch.key]}
                onChange={(e) => setChannel(ch.key, e.target.value)}
                style={{ background: ch.track }}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Hex + CMYK readout */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Readout label="HEX" value={baseHex} mono />
          <Readout
            label="CMYK"
            value={`${gamut.cmyk.c} · ${gamut.cmyk.m} · ${gamut.cmyk.y} · ${gamut.cmyk.k}`}
            mono
          />
        </div>

        {/* Gamut warning tooltip/banner */}
        <GamutBanner gamut={gamut} />
      </section>

      <Divider />

      {/* ============ 3) Scheme Generator ============ */}
      <section>
        <SectionTitle
          icon={Wand2}
          title="สร้างชุดสีอัตโนมัติ"
          subtitle="Color Scheme Generator · เลือกหลักการจับคู่สี"
        />

        <div className="grid grid-cols-2 gap-2">
          {Object.entries(SCHEME_LABELS).map(([key, meta]) => {
            const active = schemeType === key;
            return (
              <button
                key={key}
                onClick={() => setSchemeType(key)}
                className={`rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-white/40 bg-white/10 shadow-inner"
                    : "border-edge bg-panel-soft hover:border-neutral-600 hover:bg-panel"
                }`}
              >
                <span
                  className={`block text-sm font-semibold ${
                    active ? "text-white" : "text-neutral-200"
                  }`}
                >
                  {meta.th}
                </span>
                <span className="block text-[11px] text-neutral-500">
                  {meta.en} · {meta.angle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Generated swatches */}
        <div className="mt-4 flex gap-2 overflow-hidden rounded-xl border border-edge p-1.5">
          {scheme.map((hex, i) => (
            <button
              key={`${hex}-${i}`}
              onClick={() => onAssign(hex)}
              title={`คลิกเพื่อกำหนดให้ ${ROLE_META[activeRole].th} · ${hex}`}
              className="group relative h-16 flex-1 overflow-hidden rounded-lg chroma-transition"
              style={{ backgroundColor: hex }}
            >
              <span
                className="absolute inset-x-0 bottom-0 px-1 py-0.5 text-center font-mono text-[9px] opacity-0 transition group-hover:opacity-100"
                style={{
                  color: readableTextColor(hex),
                  backgroundColor: "rgba(0,0,0,0.15)",
                }}
              >
                {hex}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={() => onApplyScheme(scheme)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:brightness-110 active:scale-[0.99]"
        >
          <Sparkles className="h-4 w-4" />
          ใช้ชุดสีนี้กับตัวอย่าง (Primary · Secondary · Accent)
        </button>
      </section>

      <Divider />

      {/* ============ 4) Role assignment ============ */}
      <section>
        <SectionTitle
          icon={Info}
          title="กำหนดบทบาทสี"
          subtitle="เลือกช่องที่จะแก้ แล้วคลิกสีจากชุดสีด้านบน"
        />
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(ROLE_META).map(([key, meta]) => {
            const active = activeRole === key;
            return (
              <button
                key={key}
                onClick={() => onActiveRoleChange(key)}
                className={`rounded-xl border p-2.5 text-center transition ${
                  active
                    ? "border-white ring-2 ring-white/30"
                    : "border-edge hover:border-neutral-500"
                }`}
              >
                <span
                  className="mx-auto mb-1.5 block h-8 w-full rounded-md border border-white/10 chroma-transition"
                  style={{ backgroundColor: roles[key] }}
                />
                <span className="block text-xs font-semibold text-neutral-200">
                  {meta.th}
                </span>
                <span className="block font-mono text-[10px] text-neutral-500">
                  {roles[key]}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-center text-[11px] text-neutral-500">
          กำลังแก้: <span className="text-white">{ROLE_META[activeRole].th}</span> —
          คลิกช่องสี/วงล้อ/สไลเดอร์ เพื่อกำหนดค่า
        </p>
      </section>
    </div>
  );
}

/* ---------- ชิ้นส่วนย่อย ---------- */

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-3 flex items-start gap-2.5">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-panel-soft text-emerald-400">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <h2 className="text-sm font-bold text-white">{title}</h2>
        <p className="text-[11px] text-neutral-500">{subtitle}</p>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-gradient-to-r from-transparent via-edge to-transparent" />;
}

function Readout({ label, value, mono }) {
  return (
    <div className="rounded-xl border border-edge bg-panel-soft px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
        {label}
      </p>
      <p className={`text-sm text-white ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}

function GamutBanner({ gamut }) {
  const styles = {
    safe: {
      icon: CheckCircle2,
      ring: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    },
    caution: {
      icon: Info,
      ring: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    },
    out: {
      icon: AlertTriangle,
      ring: "border-rose-500/50 bg-rose-500/10 text-rose-300",
    },
  };
  const s = styles[gamut.level];
  const Icon = s.icon;
  return (
    <div
      className={`mt-3 flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs leading-relaxed chroma-transition ${s.ring}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{gamut.message}</span>
    </div>
  );
}
