import Image from "next/image";
import { InquiryForm } from "./InquiryForm";
import { Inter, Roboto_Condensed } from "next/font/google";
import { ReferenceNav } from "@/components/reference/ReferenceNav";
import { BrandLogo } from "@/components/BrandLogo";
import { ArrowUpRight, CalendarDays, UsersRound, Zap } from "lucide-react";
import styles from "./request-demo.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-reference-sans", display: "swap" });
const condensed = Roboto_Condensed({ subsets: ["latin"], variable: "--font-condensed", weight: ["600", "700", "800"], display: "swap" });

export default function RequestDemoPage() {
  return (
    <div className={styles.page}>
      <div className={`${inter.variable} ${condensed.variable}`}><ReferenceNav solid /></div>

      <main className={styles.layout}>
        <section className={styles.intro} aria-labelledby="demo-title">
          <p className={styles.eyebrow}>Request a demo</p>
          <h1 id="demo-title">See TAGTOG<br />in <em>action.</em></h1>
          <p className={styles.description}>Explore how CRM, EMS, PMS, and IAM can connect your teams, information, responsibilities, and access. Start with the operational need that matters most to you.</p>
          <div className={styles.benefits}>
            <div><span><CalendarDays /></span><p>Tailored<br />to your needs</p></div>
            <div><span><UsersRound /></span><p>Real use cases<br />for your team</p></div>
            <div><span><Zap /></span><p>Get expert<br />guidance</p></div>
          </div>

          <div className={styles.collage} aria-label="Event connections and a TAGTOG conference badge">
            <div className={styles.lanyard}><span>TAGTOG</span></div>
            <div className={styles.clasp} />
            <div className={styles.connection}>
              <Image src="/images/reference/networking-venue.jpg" alt="Attendees connecting at an event" loading="eager" fill sizes="(max-width: 700px) 55vw, 320px" />
              <p>Meaningful<br />Connections</p>
            </div>
            <div className={styles.eventPhoto}>
              <Image src="/images/reference/hero-conference.jpg" alt="A live conference with an engaged audience" loading="eager" fill sizes="200px" />
              <p>Everything<br />in Flow.<br />Everyone<br />in Sync. <ArrowUpRight size={20} /></p>
            </div>
            <div className={styles.badge}>
              <div className={styles.badgeTop}><span className={styles.slot} /><ArrowUpRight className={styles.badgeArrow} size={30} /><p>Flow Smarter.<br />Grow<br />Further.</p><small>TECHNOLOGY. OPERATIONS. GROWTH.</small></div>
              <div className={styles.badgePhoto}><Image src="/images/reference/hero-conference.jpg" alt="" loading="eager" fill sizes="300px" /><BrandLogo alt="" eager className={styles.badgeLogo} /></div>
            </div>
            <span className={styles.handwriting}>More<br />Than<br />Events<span /></span>
          </div>
          <div className={styles.trust}>
            <p>One connected event operations ecosystem</p>
            <div><strong>CRM<small>Relationships</small></strong><strong>EMS<small>Event flow</small></strong><strong>PMS<small>Responsibilities</small></strong><strong>IAM<small>Identity &amp; access</small></strong></div>
          </div>
        </section>

        <InquiryForm />
      </main>
    </div>
  );
}
