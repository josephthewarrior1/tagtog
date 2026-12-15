import Link from "next/link";
import { ArrowRight, ChevronDown, MapPinned, Rocket, Workflow } from "lucide-react";
import styles from "./CustomProjects.module.css";

const examples = [
  {
    title: "Product launches",
    icon: Rocket,
    description: "Manage invitations and demo bookings, then assign each guest to a sales rep for follow-up after the launch.",
  },
  {
    title: "Roadshows & brand activations",
    icon: MapPinned,
    description: "Give each city its own schedule and check-in list while your central team tracks attendance across every stop.",
  },
  {
    title: "Custom workflows & integrations",
    icon: Workflow,
    description: "Route approvals to the right people or connect event registration with the CRM your team already uses.",
  },
];

export function CustomProjects() {
  return (
    <section id="custom-projects" aria-labelledby="projects-title" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.intro}>
          <p className={styles.label}>Project support</p>
          <h2 id="projects-title">We’re open to <span>custom projects.</span></h2>
          <p className={styles.description}>
            Planning a product launch, a roadshow, or something else entirely?
            Tell us how it needs to work. We can adapt TAGTOG to your process
            and connect it with the tools you already use.
          </p>
          <Link className={styles.cta} href="/custom-projects">
            Discuss your project <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.examples}>
          {examples.map(({ title, icon: Icon, description }, index) => (
            <details key={title} name="project-examples" open={index === 0}>
              <summary>
                <Icon className={styles.icon} size={24} strokeWidth={1.7} aria-hidden="true" />
                <span>{title}</span>
                <ChevronDown className={styles.chevron} size={20} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
