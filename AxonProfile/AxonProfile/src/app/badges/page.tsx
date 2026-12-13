import Link from "next/link";
import { Brand } from "@/components/brand";
import { BadgeCheck, Sparkles, Rocket, Link2, Palette, Users, Heart, Medal } from "lucide-react";

const badges = [
  ["First Steps", "Joined AxonProfile.", Sparkles],
  ["Early Axon", "One of the early members.", Rocket],
  ["Link Master", "Built a complete link collection.", Link2],
  ["Verified", "Profile verified by the platform team.", BadgeCheck],
  ["Creator", "Recognized for creating something great.", Palette],
  ["Community", "Helped make the community better.", Users],
  ["Supporter", "Supported the platform.", Heart],
  ["Veteran", "A long-standing member.", Medal],
] as const;

export default function BadgesPage() {
  return <main className="shell min-h-screen py-7"><header className="flex items-center justify-between"><Brand/><Link href="/" className="text-sm text-slate-400">Home</Link></header><section className="mt-12"><p className="text-xs tracking-[.25em] text-violet-200">ACHIEVEMENTS</p><h1 className="mt-3 text-4xl font-semibold">Badges</h1><p className="mt-3 text-slate-400">Milestones that make your profile feel personal.</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{badges.map(([title,desc,Icon]) => <article key={title} className="glass rounded-2xl p-5"><Icon className="text-violet-200" size={22}/><h2 className="mt-5 font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p></article>)}</div></section></main>;
}
