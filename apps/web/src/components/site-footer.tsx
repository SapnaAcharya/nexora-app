import { Clock, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#111827] px-5 py-8 text-sm text-gray-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-2"><Clock size={15} className="text-blue-400" /> <b className="text-white">Nexora HRMS</b> <span className="text-gray-500">— by RiddhaSoft Pvt. Ltd.</span></p>
        <p className="flex gap-6">{["9802265909", "9802265910"].map((n) => <a key={n} href={`tel:${n}`} className="flex items-center gap-2 hover:text-white"><Phone size={14} className="text-blue-400" /> {n}</a>)}</p>
        <p className="text-xs text-gray-500">© 2026 RiddhaSoft Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
