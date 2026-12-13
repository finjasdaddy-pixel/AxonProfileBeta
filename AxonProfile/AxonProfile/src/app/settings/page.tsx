import Link from "next/link";
import { Brand } from "@/components/brand";
import { Settings2 } from "lucide-react";

export default function SettingsPage() {
  return <main className="shell min-h-screen py-7"><header className="flex items-center justify-between"><Brand/><Link href="/dashboard" className="text-sm text-slate-400 hover:text-white">← Dashboard</Link></header><section className="glass mx-auto mt-12 max-w-2xl rounded-3xl p-7"><Settings2 className="text-violet-200"/><h1 className="mt-4 text-3xl font-semibold">Profile settings</h1><p className="mt-3 leading-7 text-slate-400">This page is ready for the next step: loading the signed-in profile and saving changes to the Supabase profiles table. The database schema is included in <code>supabase/schema.sql</code>.</p><div className="mt-6 rounded-xl border border-white/[.08] p-4 text-sm text-slate-300">Planned fields: display name, bio, avatar, banner, theme, social links and profile visibility.</div></section></main>;
}
