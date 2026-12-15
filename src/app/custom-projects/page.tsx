import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import { ReferenceNav } from "@/components/reference/ReferenceNav";
import { InquiryForm } from "../request-demo/InquiryForm";
import styles from "../request-demo/request-demo.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-reference-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Custom projects | TAGTOG",
  description: "Discuss a product launch, roadshow, brand activation, integration, or another custom project with the TAGTOG team.",
};

export default function CustomProjectPage() {
  return (
    <div className={`${styles.page} ${inter.variable}`}>
      <ReferenceNav solid />
      <main className={`${styles.layout} ${styles.projectLayout}`}>
        <section className={styles.intro} aria-labelledby="project-title">
          <p className={styles.eyebrow}>Custom projects</p>
          <h1 id="project-title">Tell us about<br /><em>your project.</em></h1>
          <p className={styles.description}>
            What are you planning, and where could your team use a hand?
            We can help with a product launch, a multi-city activation,
            or a workflow that needs to connect several systems.
          </p>
          <div className={styles.projectPhoto}>
            <Image src="/images/reference/exhibition.jpg" alt="Guests at a live event in an exhibition hall" fill sizes="(max-width: 900px) 90vw, 46vw" loading="eager" />
          </div>
          <Link className={styles.backToProjects} href="/#custom-projects">
            <ArrowLeft size={16} aria-hidden="true" /> See project examples
          </Link>
        </section>
        <InquiryForm project />
      </main>
    </div>
  );
}
