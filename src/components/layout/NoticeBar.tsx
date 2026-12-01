"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { SITE } from "@/data/site";

/**
 * Zeitlich begrenzter Hinweis oberhalb der Navigation.
 * Aktuell: Werkstatt-Umzug in die größere Halle (gleiche Adresse).
 * Blendet sich nach SHOW_UNTIL automatisch aus — danach kann die
 * Komponente samt Einbindung im Header wieder entfernt werden.
 */
const SHOW_UNTIL = new Date("2027-01-16T00:00:00+01:00");
const STORAGE_KEY = "notice-umzug-2026-dismissed";

export function NoticeBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (Date.now() >= SHOW_UNTIL.getTime()) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {}
    setVisible(true);
  }, []);

  // Höhe der Leiste als CSS-Variable, damit <main> darunter rutscht
  // (Header ist fixed und würde sonst den Hero-Inhalt überdecken).
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!visible || !el) {
      root.style.removeProperty("--notice-h");
      return;
    }
    const ro = new ResizeObserver(() => root.style.setProperty("--notice-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--notice-h");
    };
  }, [visible]);

  if (!visible) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  };

  return (
    <div ref={ref} role="status" className="bg-surface-deep text-surface-deep-foreground border-b border-primary/40">
      <div className="container-prose flex items-start sm:items-center gap-3 py-2 text-[13px] leading-snug">
        <span aria-hidden className="mt-1.5 sm:mt-0 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
        <p className="flex-1 sm:hidden">
          <strong className="font-semibold text-primary">Alignum wächst:</strong> Wir ziehen in
          eine größere Halle. Bis 15.01. antworten wir etwas später, gern auf den{" "}
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="underline underline-offset-2">
            AB
          </a>{" "}
          sprechen.
        </p>
        <p className="flex-1 hidden sm:block">
          <strong className="font-semibold text-primary">Alignum wächst:</strong> Wir ziehen in
          eine größere Halle, gleiche Adresse, mehr Platz für kreative Ideen. Während des Umzugs vom
          15.12. bis 15.01. antworten wir etwas später. Sprechen Sie gern auf den AB unter{" "}
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="underline underline-offset-2 whitespace-nowrap">
            {SITE.phoneDisplay}
          </a>
          , wir rufen zurück.
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Hinweis schließen"
          className="shrink-0 p-1 -m-1 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
