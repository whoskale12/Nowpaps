"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const { error: authError } = await createSupabaseBrowserClient().auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      router.replace("/admin"); router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Login gagal"); }
    finally { setBusy(false); }
  }

  return <main className="mx-auto max-w-md px-5 py-28"><h1 className="capsize text-xl font-bold">Admin Login</h1><form className="mt-8 grid gap-4" onSubmit={submit}><input className="footer__field" type="email" required autoComplete="username" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><input className="footer__field" type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p role="alert">{error}</p>}<button className="cta" disabled={busy}><span>{busy?"Signing in…":"Sign in"}</span></button></form></main>;
}
