import Link from "next/link";
import { Zap } from "lucide-react";

export function Brand() {
  return <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-cyan-200 text-black"><Zap size={17} fill="currentColor" /></span><span>axon<span className="text-violet-300">profile</span></span></Link>;
}
