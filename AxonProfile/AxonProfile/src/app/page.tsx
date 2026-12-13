import Link from "next/link";
import { ArrowDownRight, ArrowRight, BadgeCheck, Code2, Fingerprint, Layers3, Link2, ShieldCheck, Sparkles, Zap } from "lucide-react";

const features = [
  { icon: Fingerprint, title: "A profile that feels like you", desc: "Build a personal page with your own identity, visuals, and links." },
  { icon: Layers3, title: "Your style, your rules", desc: "Use a clean foundation for themes, banners, effects, and layouts." },
  { icon: BadgeCheck, title: "Collect your milestones", desc: "Showcase badges and achievements as the platform grows." },
  { icon: ShieldCheck, title: "Designed with control in mind", desc: "Account-based features and privacy-aware data policies." },
];

function Brand() {
  return <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-cyan-200 text-black"><Zap size={17} fill="currentColor" /></span><span>axon<span className="text-violet-300">profile</span></span></Link>;
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[760px]" />
      <header className="shell relative z-10 flex h-20 items-center justify-between border-b border-white/[.07]">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#showcase" className="transition hover:text-white">Preview</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link className="btn btn-quiet text-sm" href="/login">Log in</Link>
          <Link className="btn btn-primary text-sm" href="/signup">Get started <ArrowRight size={15} /></Link>
        </div>
      </header>

      <section className="shell relative z-10 grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[.07] px-3 py-1.5 text-xs text-violet-100"><Sparkles size={14} /> A new home for your online identity</div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-.055em] sm:text-6xl lg:text-7xl">Your corner of the internet. <span className="gradient-text">Reimagined.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">One profile. Your personality. Every link that matters — wrapped in a distinctive, minimal space made to feel like yours.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/signup" className="btn btn-primary">Create your profile <ArrowRight size={16} /></Link><a href="#features" className="btn btn-quiet">Explore the platform <ArrowDownRight size={16} /></a></div>
          <div className="mt-10 flex items-center gap-3 text-xs text-slate-500"><span className="h-px w-9 bg-violet-300/50" /> BUILT FOR YOUR DIGITAL IDENTITY</div>
        </div>

        <div id="showcase" className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-8 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="glass floaty relative rounded-[28px] p-3 shadow-2xl shadow-black/40">
            <div className="overflow-hidden rounded-[20px] border border-white/[.08] bg-[#0b0c12]">
              <div className="relative h-36 overflow-hidden bg-gradient-to-br from-[#4a2d84] via-[#24244a] to-[#153b4a]">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 0 1px, transparent 2px), radial-gradient(circle at 70% 60%, white 0 1px, transparent 2px)", backgroundSize: "43px 37px" }} />
                <div className="absolute -right-4 -top-20 h-56 w-56 rounded-full border border-white/20" /><div className="absolute -right-[-35px] -top-8 h-40 w-40 rounded-full border border-white/10" />
                <span className="absolute bottom-4 left-5 text-xs tracking-[.25em] text-white/70">AXON / PROFILE 001</span>
              </div>
              <div className="px-5 pb-5">
                <div className="-mt-9 flex items-end justify-between"><div className="grid h-[70px] w-[70px] place-items-center rounded-2xl border-4 border-[#0b0c12] bg-gradient-to-br from-violet-200 to-cyan-200 text-2xl font-bold text-black">a.</div><span className="mb-2 inline-flex items-center gap-1 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-2.5 py-1 text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> AVAILABLE</span></div>
                <div className="mt-3 flex items-center gap-2"><h2 className="text-xl font-semibold">alex.exe</h2><BadgeCheck size={16} className="text-cyan-200" /></div>
                <p className="mt-1 text-sm text-slate-400">Building ideas into reality.</p>
                <div className="mt-5 grid grid-cols-3 gap-2"><div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-lg font-semibold">08</p><p className="mt-1 text-[10px] text-slate-500">LINKS</p></div><div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-lg font-semibold">04</p><p className="mt-1 text-[10px] text-slate-500">BADGES</p></div><div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-lg font-semibold">01</p><p className="mt-1 text-[10px] text-slate-500">YEAR</p></div></div>
                <div className="mt-4 flex gap-2"><div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[.06] py-3 text-xs"><Link2 size={14} /> Website</div><div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[.06] py-3 text-xs"><Code2 size={14} /> GitHub</div></div>
              </div>
            </div>
          </div>
          <div className="glass absolute -left-7 top-16 hidden rounded-2xl p-3 sm:block"><div className="flex items-center gap-2 text-xs"><span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-300/15 text-violet-200"><Sparkles size={15}/></span><span><b className="block text-white">Personalized</b><span className="text-slate-500">Every detail matters</span></span></div></div>
          <div className="glass absolute -bottom-5 -right-3 hidden rounded-2xl p-3 sm:block"><div className="flex items-center gap-2 text-xs"><span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/15 text-cyan-200"><ShieldCheck size={15}/></span><span><b className="block text-white">Your space</b><span className="text-slate-500">Built to grow with you</span></span></div></div>
        </div>
      </section>

      <section id="features" className="shell relative z-10 py-20">
        <div className="mb-10 max-w-2xl"><p className="text-xs font-semibold tracking-[.25em] text-violet-200">THE FOUNDATION</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">More than a link page.</h2><p className="mt-3 leading-7 text-slate-400">A flexible starting point for the profile platform you want to create.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{features.map(({icon: Icon,title,desc}, i) => <article key={title} className="glass rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30"><div className="mb-7 grid h-10 w-10 place-items-center rounded-xl border border-violet-200/15 bg-violet-200/[.07] text-violet-200"><Icon size={19}/></div><p className="mb-2 text-xs text-slate-600">0{i+1}</p><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p></article>)}</div>
      </section>

      <section id="about" className="shell relative z-10 pb-24 pt-10">
        <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:p-10 md:flex-row md:items-center"><div><p className="text-xs font-semibold tracking-[.25em] text-cyan-200">YOUR IDENTITY STARTS HERE</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Make it unmistakably yours.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">Create an account to begin. Profile publishing and database features become available after Supabase setup.</p></div><Link href="/signup" className="btn btn-primary shrink-0">Start building <ArrowRight size={16}/></Link></div>
      </section>

      <footer className="shell relative z-10 flex flex-col justify-between gap-3 border-t border-white/[.07] py-7 text-xs text-slate-500 sm:flex-row"><Brand /><span>© {new Date().getFullYear()} AxonProfile. A fresh start for your online identity.</span><span>Designed for the next version of you.</span></footer>
    </main>
  );
}
