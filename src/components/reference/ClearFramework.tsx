"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./ClearFramework.module.css";

const stages = [
  { name: "Connect", detail: "Bring schedules, documents, and team updates together in one place." },
  { name: "Locate", detail: "Find the latest event details without comparing files or searching through chats." },
  { name: "Ensure", detail: "Keep names, dates, and locations consistent across every schedule and document." },
  { name: "Account", detail: "See what changed, when it changed, and who approved it." },
  { name: "Route", detail: "Share updates with the right people and limit access based on their roles." },
];

export function ClearFramework() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = stages.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    tabs.current[next]?.focus();
  }

  return (
    <section id="clear" className={styles.section} aria-labelledby="clear-title">
      <h2 id="clear-title">Make every event <span>CLEAR.</span></h2>
      <div className={styles.layout}>
        <div className={styles.tabs} role="tablist" aria-label="CLEAR framework">
          {stages.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              ref={(tab) => { tabs.current[index] = tab; }}
              id={`clear-tab-${name}`}
              aria-controls={`clear-panel-${name}`}
              aria-label={name}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <span aria-hidden="true">{name[0]}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>
        {stages.map(({ name, detail }, index) => (
          <div
            key={name}
            className={styles.panel}
            role="tabpanel"
            tabIndex={0}
            id={`clear-panel-${name}`}
            aria-labelledby={`clear-tab-${name}`}
            hidden={active !== index}
          >
            <span>Step {index + 1} of {stages.length}</span>
            <h3>{name}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
