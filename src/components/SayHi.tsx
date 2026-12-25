"use client";

import Image from "next/image";
import { type SubmitEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";

type Labels = Record<
  "back" | "today" | "greeting" | "ask" | "name" | "namePlaceholder" | "note" | "notePlaceholder" | "send" | "subject" | "sent",
  string
>;

function everySecond(listener: () => void) {
  const timer = window.setInterval(listener, 1000);
  return () => window.clearInterval(timer);
}

/** A Messages chat on a phone. The site has no server, so sending hands the note to the visitor's own email app. */
export function SayHi({ email, language, labels }: { email: string; language: string; labels: Labels }) {
  const [sent, setSent] = useState(false);
  const chat = useRef<HTMLDivElement>(null);
  const time = useSyncExternalStore(
    everySecond,
    () => new Date().toLocaleTimeString(language, { hour: "numeric", minute: "2-digit" }),
    () => "9:41",
  );

  // The answer can land below the fold of the little screen.
  useEffect(() => {
    if (sent) chat.current!.scrollTop = chat.current!.scrollHeight;
  }, [sent]);

  function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const note = String(form.get("note")).trim();
    const subject = encodeURIComponent(`${labels.subject} ${name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(`${note}\r\n\r\n${name}`)}`;
    setSent(true);
  }

  return (
    <form className="phone" onSubmit={send}>
      <div className="screen">
        <header>
          <div className="status" aria-hidden="true">
            <span>{time.replace(/\s?[ap]\.?\s?m\.?$/i, "")}</span>
            <svg viewBox="0 0 70 14" width="70" height="14" fill="currentColor">
              <path d="M0 9h3v4H0zM5 6.500h3V13H5zM10 3.500h3V13h-3zM15 1h3v12h-3z" />
              <path d="M31 3.200c2.6 0 5 1 6.8 2.700l1.3-1.400A11.7 11.7 0 0 0 31 1.200c-3.1 0-6 1.2-8.1 3.300l1.3 1.400A9.8 9.8 0 0 1 31 3.200Zm0 4c1.5 0 2.9.6 4 1.600l1.3-1.400A7.8 7.8 0 0 0 31 5.200c-2 0-3.9.8-5.3 2.200L27 8.800c1.1-1 2.5-1.6 4-1.600Zm2.6 3L31 13l-2.6-2.800a3.8 3.8 0 0 1 5.2 0Z" />
              <rect x="44.5" y="1.5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
              <rect x="46" y="3" width="15" height="8" rx="2.2" />
              <path d="M67 5v4c.8-.3 1.4-1.1 1.4-2S67.8 5.3 67 5Z" opacity=".5" />
            </svg>
          </div>
          <a href="#home">
            <svg viewBox="0 0 12 20" width="11" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2 2 10l8 8" />
            </svg>
            {labels.back}
          </a>
          <div className="contact-name">
            <Image src="/images/kabeer-chaturvedi.jpg" alt="" width={800} height={800} />
            <strong>Kabeer</strong>
            <span>iMessage</span>
          </div>
          <span className="video" aria-hidden="true">
            <svg viewBox="0 0 22 14" width="19" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
              <rect x="1" y="1" width="13" height="12" rx="3" />
              <path d="m14 6 6-3.500v9L14 8" />
            </svg>
          </span>
        </header>
        <div className="chat" ref={chat}>
          <p className="when">
            {labels.today} {time}
          </p>
          <p className="bubble">{labels.greeting}</p>
          <p className="bubble tail">{labels.ask}</p>
          <label className="bubble mine tail">
            {labels.name}
            <input name="name" required pattern=".*\S.*" maxLength={80} autoComplete="name" placeholder={labels.namePlaceholder} />
          </label>
          <p className="bubble tail" role="status" hidden={!sent}>
            {sent && labels.sent}
          </p>
        </div>
        <footer>
          <span className="plus" aria-hidden="true" />
          <div className="compose">
            <textarea name="note" required rows={1} maxLength={1000} aria-label={labels.note} placeholder={labels.notePlaceholder} />
            <button aria-label={labels.send}>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 14V2M3 7l5-5 5 5" />
              </svg>
            </button>
          </div>
        </footer>
      </div>
      <Image src="/images/iphone.webp" alt="" width={739} height={1472} />
    </form>
  );
}
