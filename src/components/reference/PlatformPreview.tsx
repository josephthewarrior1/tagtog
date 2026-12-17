"use client";

import { useRef, useState } from "react";
import { ArrowRight, CalendarDays, Check, ClipboardCheck, MapPin, ShieldCheck, UsersRound, X } from "lucide-react";
import styles from "./PlatformPreview.module.css";

const examples = [
  {
    id: "ems", name: "Event schedule", icon: CalendarDays,
    description: "Keep speakers and crew on the same schedule.",
    heading: "Run of show",
    rows: [
      ["09:00", "Guest check-in", "Lobby"],
      ["10:00", "Opening keynote", "Main stage"],
      ["11:30", "Product demos", "Demo area"],
    ],
  },
  {
    id: "crm", name: "Guest list", icon: UsersRound,
    description: "Track invitations, replies, and check-ins.",
    heading: "Guest invitations",
    rows: [
      ["AS", "Ayu Sari", "Confirmed"],
      ["RP", "Raka Putra", "Invited"],
      ["DW", "Dina Wijaya", "Confirmed"],
    ],
  },
  {
    id: "pms", name: "Team tasks", icon: ClipboardCheck,
    description: "Assign tasks and see what’s ready for launch.",
    heading: "Launch checklist",
    rows: [
      ["done", "Approve stage layout", "Production"],
      ["done", "Print guest badges", "Guest services"],
      ["todo", "Test microphones", "Audio"],
    ],
  },
  {
    id: "iam", name: "Access control", icon: ShieldCheck,
    description: "Choose who can view or edit event details.",
    heading: "Guest list access",
    rows: [
      ["role", "Event manager", "Can edit"],
      ["role", "Registration team", "Can edit"],
      ["role", "Venue coordinator", "View only"],
    ],
  },
];

function Miniature({ id }: { id: string }) {
  return (
    <span aria-hidden="true" className={styles.mini} data-feature={id}>
      {id === "ems" && <>
        <span className={styles.calendar}>
          <span>WED<b>14</b></span><span>THU<b>15</b></span><span>FRI<b>16</b></span>
        </span>
        <span className={styles.tag}><MapPin size={15} /> Main stage</span>
      </>}
      {id === "crm" && <>
        <span className={styles.person}>
          <span className={styles.avatar}>AS</span> Ayu Sari
        </span>
        <span className={styles.tag}><Check size={15} /> Confirmed</span>
      </>}
      {id === "pms" && <>
        <span className={styles.tasks}>
          <span><Check size={15} /> Stage layout</span>
          <span><Check size={15} /> Guest badges</span>
        </span>
        <span className={styles.tag}>2 of 3 complete</span>
      </>}
      {id === "iam" && <>
        <span className={styles.person}><ShieldCheck size={22} /> Event manager</span>
        <span className={styles.tag}>Can edit <Check size={15} /></span>
      </>}
    </span>
  );
}

export function PlatformPreview() {
  const [selected, setSelected] = useState(examples[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className={styles.section} id="platform" aria-labelledby="platform-title">
      <h2 id="platform-title">How TAGTOG works</h2>
      <div className={styles.options}>
        {examples.map((example) => (
          <button key={example.id} className={styles.card} type="button"
            aria-haspopup="dialog" aria-labelledby={`${example.id}-name`}
            aria-describedby={`${example.id}-details`}
            onClick={() => {
              setSelected(example);
              dialog.current?.showModal();
            }}>
            <span className={styles.name} id={`${example.id}-name`}>{example.name}</span>
            <span className={styles.description} id={`${example.id}-details`}>{example.description}</span>
            <Miniature id={example.id} />
            <span className={styles.arrow}><ArrowRight size={19} strokeWidth={1.5} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="sample-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className={styles.example}>
          <button type="button" className={styles.close} aria-label="Close example" onClick={() => dialog.current?.close()}>
            <X size={21} aria-hidden="true" />
          </button>
          <p className={styles.label}><selected.icon size={20} aria-hidden="true" /> {selected.id.toUpperCase()} · {selected.name}</p>
          <h3 id="sample-title" aria-live="polite">{selected.heading}</h3>
          <p>Example event · Jakarta Product Launch</p>
          <div className={styles.sheet}>
            <ul>
              {selected.rows.map(([key, name, detail]) => (
                <li key={name}>
                  {selected.id === "ems" ? <time>{key}</time>
                    : selected.id === "crm" ? <span className={styles.avatar}>{key}</span>
                    : selected.id === "iam" ? <ShieldCheck size={21} className={styles.role} aria-hidden="true" />
                    : <span className={styles.checkbox} data-done={key === "done"}>
                        {key === "done" && <Check size={16} aria-hidden="true" />}
                        <span className="sr-only">{key === "done" ? "Complete" : "Pending"}</span>
                      </span>}
                  <strong>{name}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.switcher} role="group" aria-label="Explore examples">
            {examples.map((example) => (
              <button key={example.id} type="button" aria-label={example.name} title={example.name}
                aria-pressed={selected.id === example.id} onClick={() => setSelected(example)}>
                <example.icon size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
