"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { portalUrl } from "./portal";
import styles from "./ReferenceNav.module.css";

const links = [
  { label: "Platform", id: "platform" },
  { label: "CLEAR", id: "clear" },
  { label: "Gallery", id: "gallery" },
  { label: "Custom projects", id: "custom-projects" },
  { label: "Partners", id: "partners" },
];

export function ReferenceNav({ solid = false, home = false }: { solid?: boolean; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    const wide = window.matchMedia("(min-width: 881px)");
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`${styles.header} ${solid ? styles.solid : ""}`}
      ref={header}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) close(); }}
    >
      <nav aria-label="Main navigation" className={styles.nav}>
        <Link href="/" aria-label="TAGTOG home" onClick={close}>
          <BrandLogo eager alt="" className={styles.logo} />
        </Link>
        <button ref={toggle} type="button" className={styles.toggle} aria-expanded={open}
          aria-controls="primary-links" aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="primary-links" className={styles.links} data-open={open}>
          {links.map(({ id, label }) => (
            home ? <a key={id} href={`#${id}`} onClick={close}>{label}</a>
              : <Link key={id} href={`/#${id}`} onClick={close}>{label}</Link>
          ))}
          <a className={styles.signIn} href={portalUrl} onClick={close}>
            Sign in <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
        <Link href="/request-demo" className={styles.demo} onClick={close}>Book a demo</Link>
      </nav>
    </header>
  );
}
