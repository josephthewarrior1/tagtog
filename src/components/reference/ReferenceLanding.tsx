import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ScanQrCode, Check } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppLink } from "./ContactLinks";
import { ClearFramework } from "./ClearFramework";
import { CustomProjects } from "./CustomProjects";
import { EventGallery } from "./EventGallery";
import { Partners } from "./Partners";
import { PlatformPreview } from "./PlatformPreview";
import { ReferenceNav } from "./ReferenceNav";
import styles from "./ReferenceLanding.module.css";

export function ReferenceLanding() {
  return (
    <div id="top" className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Link href="/custom-projects" className={styles.notice}>
        Planning a product launch?
        <span><ArrowRight aria-hidden="true" size={22} /> Talk to our team</span>
      </Link>
      <ReferenceNav home />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <svg className={styles.ribbon} aria-hidden="true" viewBox="0 0 1000 690" fill="none">
            <path d="M 770 -96 C 120 -4, 20 510, 342 594 C 576 655, 426 366, 190 527 Q 83 600 -32 784"
              stroke="currentColor" strokeWidth="67" />
          </svg>
          <div className={styles.container}>
            <div className={styles.copy}>
              <p className={styles.kicker}>Event management software</p>
              <h1 id="hero-title">Everything in Flow.<br /><span>Everyone in Sync.</span></h1>
              <p className={styles.intro}>Plan your event, assign tasks, and track guests from invitation to check-in.</p>
              <div className={styles.actions}>
                <Link href="/request-demo" className={styles.primary}>Book a demo</Link>
                <a className={styles.explore} href="#platform">
                  See how it works <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className={styles.scene}>
              <Image src="/images/events/qr-check-in.webp" alt="A guest shows his QR code at the registration desk" width={1536} height={1441} preload unoptimized />
              <div className={styles.session} aria-hidden="true">
                <span><ScanQrCode size={25} strokeWidth={1.8} /></span>
                <div>QR check-in<small>Registration desk</small></div>
              </div>
              <div className={styles.admitted} aria-hidden="true"><Check size={22} strokeWidth={2.5} /> Checked in</div>
            </div>
          </div>
        </section>
        <Partners />
        <PlatformPreview />
        <ClearFramework />
        <EventGallery />
        <CustomProjects />
      </main>
      <footer className={styles.footer} id="footer">
        <div className={styles.container}>
          <a href="#top" aria-label="TAGTOG, back to top"><BrandLogo alt="" className={styles.logo} /></a>
          <small>© {new Date().getFullYear()} TAGTOG</small>
          <nav aria-label="Footer">
            <Link href="/request-demo">Book a demo</Link>
            <Link href="/custom-projects">Custom projects</Link>
            <WhatsAppLink />
          </nav>
        </div>
      </footer>
    </div>
  );
}
