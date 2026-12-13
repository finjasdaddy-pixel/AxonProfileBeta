import Link from "next/link";
import { Brand } from "@/components/brand";

export default function PrivacyPage() {
  return <main className="shell min-h-screen py-7"><header className="flex items-center justify-between"><Brand/><Link href="/" className="text-sm text-slate-400">Home</Link></header><article className="glass mx-auto mt-12 max-w-3xl rounded-3xl p-8"><h1 className="text-3xl font-semibold">Privacy policy — draft</h1><p className="mt-4 leading-7 text-slate-400">This starter text is not legal advice and must be completed before launch. Explain what data is collected, why it is processed, retention periods, hosting providers, user rights, and how users can contact the operator. Do not publish this draft as a final policy.</p></article></main>;
}
