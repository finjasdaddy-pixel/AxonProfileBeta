import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Brand } from "@/components/brand";
import { ArrowUpRight, BadgeCheck, ExternalLink, Settings2, UserRound } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  if (!supabase) return <main className="shell py-16"><Brand/><section className="glass mt-10 rounded-3xl p-8"><h1 className="text-3xl font-semibold">Dashboard preview</h1><p className="mt-3 text-slate-400">Configure Supabase to enable real accounts and dashboard data.</p><Link className="btn btn-primary mt-6" href="/signup">Create account</Link></section></main>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const username = (user.user_metadata?.username as string | undefined) || user.email?.split("@")[0] || "member";
  return <main className="shell min-h-screen py-7">
    <header className="flex items-center justify-between border-b border-white/[.08] pb-5"><Brand/><form action="/auth/signout" method="post"><button className="btn btn-quiet text-sm">Sign out</button></form></header>
    <div className="py-10"><p className="text-xs font-semibold tracking-[.25em] text-violet-200">YOUR WORKSPACE</p><h1 className="mt-3 text-4xl font-semibold">Welcome, {username}.</h1><p className="mt-3 text-slate-400">Your AxonProfile setup starts here.</p></div>
    <div className="grid gap-4 md:grid-cols-3"><section className="glass rounded-2xl p-5 md:col-span-2"><div className="flex items-center gap-2"><UserRound className="text-violet-200"/><h2 className="font-semibold">Your profile</h2></div><div className="mt-5 rounded-xl border border-white/[.08] p-4"><p className="text-sm text-slate-500">Public profile URL</p><p className="mt-1 font-medium">/{username}</p><p className="mt-3 text-xs text-slate-500">Public profile publishing is the next development step.</p></div><Link href="/settings" className="btn btn-quiet mt-4 text-sm"><Settings2 size={15}/> Profile settings <ArrowUpRight size={15}/></Link></section>
    <section className="glass rounded-2xl p-5"><BadgeCheck className="text-cyan-200"/><h2 className="mt-3 font-semibold">Your badges</h2><p className="mt-2 text-sm leading-6 text-slate-400">Achievements will appear here as you use the platform.</p><div className="mt-5 flex gap-2"><span className="rounded-lg border border-white/10 p-2 text-slate-500"><BadgeCheck size={18}/></span><span className="rounded-lg border border-white/10 p-2 text-slate-500"><ExternalLink size={18}/></span></div></section></div>
    <p className="mt-8 text-xs text-slate-600">Signed in as {user.email}</p>
  </main>;
}
