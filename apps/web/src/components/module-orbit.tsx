import { Layers } from "lucide-react";
import { modules } from "@/lib/modules";

/** The six product areas circling Nexora. Recruitment also stands for onboarding. */
export function ModuleOrbit() {
  return (
    <div className="bg-hero relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl text-white" role="img" aria-label="Nexora connects HR, payroll, attendance, performance appraisal, training, recruitment and onboarding.">
      <span className="absolute inset-[16%] rounded-full border border-dashed border-white/40" />
      <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-white text-navy shadow-xl"><Layers size={40} /></span>
      {modules.map((m, i) => {
        const angle = (i / modules.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span key={m.id} style={{ left: `${(50 + 34 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 34 * Math.sin(angle)).toFixed(2)}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 text-center">
            <span className={`float mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br shadow-xl ring-2 ring-white/40 ${m.tone}`} style={{ animationDelay: `${i * -0.8}s` }}><m.icon size={24} /></span>
            <span className="mt-1 block text-[11px] font-bold">{m.short}</span>
          </span>
        );
      })}
    </div>
  );
}
