import { FlaskConical, Palette } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-edge/70 bg-ink-soft/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500 via-purple-500 to-emerald-400 shadow-lg shadow-purple-900/30">
            <FlaskConical className="h-6 w-6 text-white drop-shadow" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              ChromaLab
              <span className="ml-2 text-sm font-normal text-neutral-400">
                ห้องทดลองทฤษฎีสี
              </span>
            </h1>
            <p className="text-xs text-neutral-500">
              Interactive Color Playground · หลักการใช้สี
            </p>
          </div>
        </div>

        <div className="hidden flex-1 text-center lg:block">
          <p className="text-sm font-medium text-neutral-300">
            พัฒนาระบบโดย นายพัชรกฤษฎิ์ เนื้อไม้
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-edge bg-panel px-4 py-2 text-xs text-neutral-400 sm:flex">
          <Palette className="h-4 w-4 text-emerald-400" />
          <span>สาขาวิชาดิจิทัลกราฟิก</span>
        </div>
      </div>
    </header>
  );
}
