import { FileText, ShieldCheck, Users, Zap } from "lucide-react";
import { Button, Glass } from "@/components/ds";

const SITE = "https://nexorahrms.com";
const points = [[Zap, "Real-time biometric sync across all branches"], [ShieldCheck, "Secure role-based access control"], [FileText, "Complete attendance & payroll reports"]] as const;

export function LoginPanel() {
  return (
    <Glass className="p-6 sm:p-7">
      <h2 className="font-display text-xl font-bold">Welcome Back</h2>
      <p className="mt-1 text-sm text-blue-100">Sign in to access your Nexora HRMS account</p>
      <Button href={`${SITE}/login/hrms`} variant="light" className="mt-5 w-full"><Users size={18} /> Customer Login</Button>
      <p className="mt-3 text-right text-xs text-blue-100">or <a href={`${SITE}/login/hrms?type=partner`} className="ml-1 font-semibold text-white underline-offset-4 hover:underline">Reseller Login</a></p>
      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-blue-100">
        {points.map(([Icon, text]) => <li key={text} className="flex items-center gap-2"><Icon size={14} className="shrink-0 text-sky-300" /> {text}</li>)}
      </ul>
    </Glass>
  );
}
