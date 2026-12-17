"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Grid2X2, X } from "lucide-react";
import styles from "./EventGallery.module.css";

const photos = [
  { file: "attendee-check", title: "Guest check-in", alt: "Two team members work at laptops as a guest waits with his phone" },
  { file: "arrivals", title: "Guest arrivals", alt: "Guests line up beside the registration table in a hotel lobby" },
  { file: "guest-assistance", title: "Guest assistance", alt: "Staff help two guests at the welcome desk" },
  { file: "phone-support", title: "Mobile check-in", alt: "A team member and a guest check their phones together at registration" },
  { file: "desk-team", title: "Registration team", alt: "Three staff members in red work together at a Lunar New Year event" },
  { file: "campus-check-in", title: "Campus registration", alt: "A guest checks in on a laptop while the event team assists at the table" },
];

export function EventGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];

  function openPhoto(position: number) {
    setIndex(position);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    setIndex((position) => (position + direction + photos.length) % photos.length);
  }

  return (
    <section className={styles.section} id="gallery" aria-labelledby="gallery-title">
      <div className={styles.layout}>
        <h2 id="gallery-title">TAGTOG in action<span>.</span></h2>
        <button className={styles.view} type="button" aria-haspopup="dialog" onClick={() => openPhoto(0)}>
          <Grid2X2 size={18} aria-hidden="true" /> View all {photos.length} photos
        </button>
        <div className={styles.grid}>
          {photos.slice(0, 3).map((photo, i) => (
            <button type="button" key={photo.file} aria-label={`Enlarge photo of ${photo.title}`}
              aria-haspopup="dialog" onClick={() => openPhoto(i)}>
              <Image src={`/images/events/${photo.file}.webp`} alt={photo.alt} fill unoptimized />
              <span><Expand size={18} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.viewer} aria-label="TAGTOG event photos"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <div className={styles.toolbar}>
          <p aria-live="polite" aria-atomic="true">
            <span>{index + 1} / {photos.length}</span> {current.title}
          </p>
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className={styles.frame}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = changedTouches[0].clientX - start.x;
            const dy = changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1);
          }}>
          <Image key={current.file} src={`/images/events/${current.file}.webp`} fill unoptimized
            alt={current.alt} draggable={false} />
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <div className={styles.thumbs}>
            {photos.map((photo, i) => (
              <button key={photo.file} type="button" aria-label={`Show ${photo.title}`}
                aria-pressed={index === i} onClick={() => setIndex(i)}>
                <Image src={`/images/events/${photo.file}.webp`} alt="" fill unoptimized />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
