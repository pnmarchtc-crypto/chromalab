import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ColorControls from "./components/ColorControls";
import PreviewArea from "./components/PreviewArea";

export default function App() {
  // สีฐานที่กำลังเลือกจากวงล้อ/สไลเดอร์
  const [baseHex, setBaseHex] = useState("#845EC2");

  // บทบาทสีที่ส่งไปยังตัวอย่าง (Preview)
  const [roles, setRoles] = useState({
    primary: "#845EC2",
    secondary: "#2C2A4A",
    accent: "#00C9A7",
  });

  // ช่องบทบาทที่กำลังแก้ไข
  const [activeRole, setActiveRole] = useState("primary");

  // เปลี่ยนสีฐาน + อัปเดตบทบาทที่กำลังเลือกอยู่ทันที (เรียลไทม์)
  const handleBaseChange = (hex) => {
    const value = hex.toUpperCase();
    setBaseHex(value);
    setRoles((prev) => ({ ...prev, [activeRole]: value }));
  };

  // คลิกสีจากชุดสี → กำหนดให้ช่องบทบาทที่เลือก
  const handleAssign = (hex) => {
    const value = hex.toUpperCase();
    setBaseHex(value);
    setRoles((prev) => ({ ...prev, [activeRole]: value }));
  };

  // ใช้ทั้งชุดสี → แม็พไปยัง primary / secondary / accent
  const handleApplyScheme = (scheme) => {
    if (!scheme || scheme.length === 0) return;
    // เลือกสีที่แตกต่างกันจากชุดเพื่อความชัดเจน
    const primary = scheme[Math.min(2, scheme.length - 1)];
    const secondary = scheme[0];
    const accent = scheme[scheme.length - 1];
    setRoles({
      primary: primary.toUpperCase(),
      secondary: secondary.toUpperCase(),
      accent: accent.toUpperCase(),
    });
  };

  return (
    <div className="flex h-full min-h-screen flex-col bg-ink">
      <Header />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-5 p-4 sm:p-5 lg:flex-row lg:gap-6 lg:p-6">
        {/* ---------- แผงเครื่องมือ (ซ้าย) ---------- */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-edge bg-panel lg:w-[420px] lg:shrink-0">
          <div className="border-b border-edge/70 px-5 py-3">
            <h2 className="text-sm font-bold text-white">🎛️ เครื่องมือควบคุมสี</h2>
            <p className="text-[11px] text-neutral-500">Tools · Left Panel</p>
          </div>
          <div className="min-h-[520px] flex-1 lg:min-h-0">
            <ColorControls
              baseHex={baseHex}
              onBaseChange={handleBaseChange}
              roles={roles}
              activeRole={activeRole}
              onActiveRoleChange={setActiveRole}
              onAssign={handleAssign}
              onApplyScheme={handleApplyScheme}
            />
          </div>
        </div>

        {/* ---------- พื้นที่ตัวอย่าง (ขวา) ---------- */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-edge bg-ink-soft">
          <PreviewArea roles={roles} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
