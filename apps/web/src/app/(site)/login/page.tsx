import type { Metadata } from "next";
import { CustomerLogin } from "@/components/customer-login";

export const metadata: Metadata = { title: "Customer Login", description: "Sign in to your Nexora HRMS account." };

export default function Login() {
  return <CustomerLogin />;
}
