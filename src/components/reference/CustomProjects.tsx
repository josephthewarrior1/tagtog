import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./CustomProjects.module.css";

export function CustomProjects() {
  return (
    <section id="custom-projects" aria-labelledby="projects-title" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.photo}>
          <Image src="/images/events/live-show.webp" alt="A performer steps into the spotlight on a blue stage"
            fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized />
        </div>
        <div className={styles.copy}>
          <span>Custom projects</span>
          <h2 id="projects-title">Built around your event.</h2>
          <p>From product launches to roadshows, we tailor TAGTOG to your team’s workflow and the tools you already use.</p>
          <Link href="/custom-projects">
            Discuss your project <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
