import type { Metadata } from "next";
import { LoginCard } from "@/components/login-card";

export const metadata: Metadata = { title: "Website admin sign in" };

export default function SignIn() {
  return (
    <section className="bg-hero grid min-h-[34rem] place-items-center px-5 py-12">
      <div className="w-full max-w-sm">
        <p className="mb-3 text-center text-sm font-semibold text-blue-100">Website and blog administrators</p>
        <LoginCard startOpen />
      </div>
    </section>
  );
}
