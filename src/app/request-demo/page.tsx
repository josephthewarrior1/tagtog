import Image from "next/image";
import { InquiryForm } from "./InquiryForm";
import { ReferenceNav } from "@/components/reference/ReferenceNav";
import { BrandLogo } from "@/components/BrandLogo";
import { ArrowUpRight, CalendarDays, UsersRound, Zap } from "lucide-react";
import styles from "./request-demo.module.css";

export default function RequestDemoPage() {
  return (
    <div className={styles.page}>
      <ReferenceNav solid />

      <main className={styles.layout}>
        <section className={styles.intro} aria-labelledby="demo-title">
          <p className={styles.eyebrow}>Request a demo</p>
          <h1 id="demo-title">See TAGTOG<br />in <em>action.</em></h1>
          <p className={styles.description}>See how your team can manage contacts, plan projects, and run events from one TAGTOG Portal.</p>
          <div className={styles.benefits}>
            <div><span><CalendarDays /></span><p>Tailored<br />to your needs</p></div>
            <div><span><UsersRound /></span><p>Real use cases<br />for your team</p></div>
            <div><span><Zap /></span><p>Get expert<br />guidance</p></div>
          </div>

          <div className={styles.collage} aria-label="Event connections and a TAGTOG conference badge">
            <div className={styles.lanyard}><span>TAGTOG</span></div>
            <div className={styles.clasp} />
            <div className={styles.connection}>
              <Image src="/images/events/guest-assistance.webp" alt="Guests getting help at check-in" loading="eager" fill sizes="(max-width: 700px) 55vw, 320px" />
              <p>Meaningful<br />Connections</p>
            </div>
            <div className={styles.eventPhoto}>
              <Image src="/images/events/live-show.webp" alt="A performer under stage lights" loading="eager" fill sizes="200px" />
              <p>Everything<br />in Flow.<br />Everyone<br />in Sync. <ArrowUpRight size={20} /></p>
            </div>
            <div className={styles.badge}>
              <div className={styles.badgeTop}><span className={styles.slot} /><ArrowUpRight className={styles.badgeArrow} size={30} /><p>Flow Smarter.<br />Grow<br />Further.</p><small>TECHNOLOGY. OPERATIONS. GROWTH.</small></div>
              <div className={styles.badgePhoto}><Image src="/images/events/desk-support.webp" alt="" loading="eager" fill sizes="300px" /><BrandLogo alt="" eager className={styles.badgeLogo} /></div>
            </div>
            <span className={styles.handwriting}>More<br />Than<br />Events<span /></span>
          </div>
          <div className={styles.trust}>
            <p>Three tools, one TAGTOG Portal</p>
            <div><strong>CRM<small>Relationships</small></strong><strong>PMS<small>Projects</small></strong><strong>EMS<small>Events</small></strong></div>
          </div>
        </section>

        <InquiryForm />
      </main>
    </div>
  );
}
