import { Phone } from "lucide-react";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-[#111827] px-5 py-8 text-sm text-gray-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-3">
          {/* The logo is navy; the filters turn it white so it reads on the dark footer. */}
          <Image src="/brand/logo.png" alt="Nexora HRMS" width={3955} height={2003} sizes="120px" className="h-14 w-auto brightness-0 invert" />
          <span className="text-gray-500">by RiddhaSoft Pvt. Ltd.</span>
        </p>
        <p className="flex gap-6">{["9802265910"].map((n) => <a key={n} href={`tel:${n}`} className="flex items-center gap-2 hover:text-white"><Phone size={14} className="text-blue-400" /> {n}</a>)}</p>
        <p className="text-xs text-gray-500">© 2026 RiddhaSoft Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
