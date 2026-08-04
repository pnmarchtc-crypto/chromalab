# ChromaLab · ห้องทดลองทฤษฎีสี

สื่อการเรียนรู้แบบโต้ตอบ (Interactive) เรื่อง **หลักการใช้สี** สำหรับนักเรียน ปวช. ปีที่ 2
พัฒนาด้วย **React (Vite)** + **Tailwind CSS**

## ✨ ฟีเจอร์

- 🎨 **วงล้อสี (Color Wheel)** — คลิก/ลากเพื่อเลือกสีฐาน
- 🪄 **สร้างชุดสีอัตโนมัติ** — Monochromatic, Complementary, Analogous, Triadic
- 🎚️ **RGB & CMYK Simulator** — ปรับค่า RGB, แสดง Hex + เตือนสีที่พิมพ์ไม่ได้ (นอก CMYK gamut)
- 👁️ **Preview เรียลไทม์** — การ์ด UI / โปสเตอร์ อัปเดตสี Primary · Secondary · Accent ทันที
- 🌙 โหมดมืด (Dark Mode) เป็นค่าเริ่มต้น

## 🚀 การติดตั้งและรัน

```bash
npm install     # ติดตั้ง dependencies
npm run dev     # รันเซิร์ฟเวอร์สำหรับพัฒนา (http://localhost:5173)
npm run build   # สร้างไฟล์สำหรับใช้งานจริง
```

## 📁 โครงสร้างโปรเจกต์

```
src/
├── components/
│   ├── Header.jsx         # ส่วนหัว + ชื่อแอป
│   ├── ColorControls.jsx  # แผงเครื่องมือ (ซ้าย)
│   ├── ColorWheel.jsx     # วงล้อสีแบบ canvas
│   ├── PreviewArea.jsx    # พื้นที่ตัวอย่าง (ขวา)
│   └── Footer.jsx         # ส่วนท้าย
├── utils/
│   └── colorUtils.js      # ตรรกะแปลงสี + สร้างชุดสี + ตรวจ CMYK
├── App.jsx                # จัดการ state ที่แชร์ระหว่างคอมโพเนนต์
├── main.jsx
└── index.css              # Tailwind + design tokens
```

---
Digital Graphic Department, Tak Technical College | พัฒนาโดย นายพัชรกฤษฎิ์ เนื้อไม้
