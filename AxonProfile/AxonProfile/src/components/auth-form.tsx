 "use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/brand";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const supabase = createClient();
    if (!supabase) {
      setMessage("Supabase is not configured yet. Add the URL and anon key to .env.local, then restart the dev server.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { data: { username: username.trim().toLowerCase() } },
        });
        if (error) throw error;
        setMessage("Account request submitted. Check your email if confirmation is enabled.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="shell flex min-h-screen items-center justify-center py-12">
    <div className="w-full max-w-md">
      <div className="mb-8 flex justify-center"><Brand /></div>
      <section className="glass rounded-3xl p-7 sm:p-9">
        <p className="text-xs font-semibold tracking-[.25em] text-violet-200">{mode === "signup" ? "YOUR NEXT CHAPTER" : "WELCOME BACK"}</p>
        <h1 className="mt-3 text-3xl font-semibold">{mode === "signup" ? "Create your account" : "Log in to AxonProfile"}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">{mode === "signup" ? "Claim your space and start shaping your profile." : "Your profile is waiting for you."}</p>
        <form className="mt-7 space-y-4" onSubmit={submit}>
          {mode === "signup" && <label className="block space-y-2 text-sm"><span>Username</span><input className="field" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" value={username} onChange={e => setUsername(e.target.value)} placeholder="yourname" /></label>}
          <label className="block space-y-2 text-sm"><span>Email</span><input className="field" required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label className="block space-y-2 text-sm"><span>Password</span><input className="field" required minLength={8} type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>
          <button className="btn btn-primary w-full disabled:opacity-50" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}</button>
        </form>
        {message && <p role="status" className="mt-4 rounded-xl border border-violet-300/20 bg-violet-300/[.06] p-3 text-sm leading-6 text-violet-100">{message}</p>}
        <p className="mt-6 text-center text-sm text-slate-400">{mode === "signup" ? "Already have an account?" : "New to AxonProfile?"} <Link className="text-violet-200 hover:text-white" href={mode === "signup" ? "/login" : "/signup"}>{mode === "signup" ? "Log in" : "Create one"}</Link></p>
        <p className="mt-5 text-center text-xs text-slate-600"><Link href="/">← Back to homepage</Link></p>
      </section>
    </div>
  </main>;
}
