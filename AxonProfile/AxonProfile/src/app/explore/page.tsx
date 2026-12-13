import Link from "next/link";
import { Brand } from "@/components/brand";
import { Search } from "lucide-react";

export default function ExplorePage() {
  return <main className="shell min-h-screen py-7"><header className="flex items-center justify-between"><Brand/><Link href="/" className="text-sm text-slate-400">Home</Link></header><section className="glass mt-12 rounded-3xl p-8"><Search className="text-violet-200"/><h1 className="mt-4 text-3xl font-semibold">Explore profiles</h1><p className="mt-3 text-slate-400">Discovery is planned for a future release. Public profiles can be queried through the API after Supabase setup.</p></section></main>;
}
