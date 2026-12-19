"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const internalLinks = ["Delivery Information", "Returns Information", "Terms & Conditions", "Terms of Use", "Privacy Policy", "Modern Slavery Statement", "Cookie Preferences"];
const shops = ["Australia Shop", "Canada Shop", "Europe Shop", "Japan Shop", "Korea Shop", "USA Shop", "WeChat Mini Program", "World Shop"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("Enter a valid email address");
    if (!consent) return setStatus("Agree to the privacy policy to continue");
    setStatus("Demo only: your address was not sent.");
  }
  return <footer className="site-footer" id="mailing-list"><div className="footer__grid">
    <div className="footer__col"><h2 className="capsize">Do Watch That</h2><ul className="footer__list"><li><a href="https://www.instagram.com/nowpaps.store/">Instagram</a></li><li><a href="https://www.instagram.com/nowpaps.store/">TikTok</a></li></ul></div>
    <div className="footer__col"><h2 className="capsize">Boring Stuff</h2><ul className="footer__list">{internalLinks.map((x) => <li key={x}><Link href="#mailing-list">{x}</Link></li>)}</ul></div>
    <div className="footer__col"><h2 className="capsize">Web Shops</h2><ul className="footer__list">{shops.map((x) => <li key={x}><Link href="/shop">{x}</Link></li>)}</ul></div>
    <div className="footer__col"><h2 className="capsize">Manor Place</h2><ul className="footer__list"><li><a href="https://manorplace.com">Visit Site</a></li><li><a href="https://manorplace.com/whats-on">Events</a></li></ul></div>
    <div className="footer__col footer__mail"><h2 className="capsize">Mailing List</h2><form noValidate onSubmit={submit}><input className="footer__field" type="email" placeholder="Email" aria-label="Email address" value={email} onChange={(e) => { setEmail(e.target.value); setStatus(""); }} /><div className="footer__consent"><input type="checkbox" id="mailing-list-consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><label htmlFor="mailing-list-consent">Agree to our privacy policy</label></div><button className="footer__submit" type="submit" disabled={!email || !consent}>Get updates</button><p className="footer__status" role="status">{status}</p></form></div>
    <div className="footer__col footer__logo"><Image src="/images/logo/3dnp.gif" alt="NOWPAPS" width={316} height={233} /></div>
  </div><p className="footer__copy capsize">© Nowpaps Limited 2026</p></footer>;
}
