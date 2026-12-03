import Link from "next/link";
export default function Footer(){return <footer className="border-t border-steel py-14 text-sm text-muted"><div className="mx-auto max-w-[1280px] px-5 md:px-10">
<div className="display text-3xl text-warm">AbdElSalame Selimane</div><p className="mt-3 max-w-sm">Independent digital studio.</p>
<div className="mt-10 flex flex-wrap gap-6"><Link href="/projects">Projects</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link></div>
<p className="mt-10 text-xs">© 2026 AbdElSalame Selimane</p></div></footer>}
