"use client";

import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const mainLinks = [
  ["Universities", "/universities"], ["Courses", "/courses"], ["Study abroad", "/study-abroad"],
  ["Scholarships", "/scholarships"], ["Resources", "/resources"],
];

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = menu === path;

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setMenu(null);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-line">
        <Link href="/" className="brand" onClick={() => setMenu(null)}>
          <Image src="/logo.png" alt="AdmissionCruise home" width={3464} height={543} sizes="(max-width: 600px) 168px, 203px" preload />
        </Link>
        <nav className={`primary-nav ${open ? "is-open" : ""}`} aria-label="Main navigation" id="main-navigation">
          {mainLinks.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href || path.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setMenu(null)}>{label}</Link>
          ))}
          <Link className="mobile-nav-cta" href="/counselling" onClick={() => setMenu(null)}>Talk to a counsellor <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
        <div className="header-actions">
          <Link href="/search" className="icon-link" aria-label="Open site search" onClick={() => setMenu(null)}><Search size={21} aria-hidden="true" /></Link>
          <Link href="/counselling" className="button header-cta">Get counselling <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <button ref={toggle} type="button" className="icon-link menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setMenu(open ? null : path)}>
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
