import Link from "next/link";
import { Brand } from "@/components/brand";

export default function TermsPage() {
  return <main className="shell min-h-screen py-7"><header className="flex items-center justify-between"><Brand/><Link href="/" className="text-sm text-slate-400">Home</Link></header><article className="glass mx-auto mt-12 max-w-3xl rounded-3xl p-8"><h1 className="text-3xl font-semibold">Terms of service — draft</h1><p className="mt-4 leading-7 text-slate-400">This is a placeholder. Before launch, define acceptable use, user-generated content rules, moderation actions, account termination, liability, and contact details. Have the final terms reviewed for the countries where you operate.</p></article></main>;
}
