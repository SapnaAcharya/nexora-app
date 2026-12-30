import type { Metadata } from "next";
import { LoginCard } from "@/components/login-card";

export const metadata: Metadata = { title: "Website admin sign in" };

export default function SignIn() {
  return (
    <section className="bg-hero grid min-h-[28rem] place-items-center px-5 py-12">
      <div className="w-full max-w-xs">
        <LoginCard />
      </div>
    </section>
  );
}
