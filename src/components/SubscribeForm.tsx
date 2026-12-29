"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { bookingEmail } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function SubscribeForm({
  prominent = false,
}: {
  prominent?: boolean;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const { t, lang } = useLanguage();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          website: data.get("website"),
          lang,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="flex items-center gap-2 text-sm text-text">
        <Check size={16} className="shrink-0 text-accent" />
        {t("subscribe.sent")}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={prominent ? "w-full" : "w-full max-w-md"}>
      <div
        className={prominent ? "flex flex-col gap-3" : "flex items-end gap-4"}
      >
        <input
          type="email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          aria-label={t("subscribe.email")}
          placeholder={t("subscribe.email")}
          className={`text-base text-text focus:border-accent focus:outline-none ${
            prominent
              ? "w-full border border-line-strong bg-bg px-4 py-3 placeholder:text-text-muted"
              : "min-w-0 flex-1 border-b border-line bg-transparent py-2 placeholder:text-text-faint"
          }`}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={`flex items-center gap-2 border text-xs tracking-wide-label transition-colors disabled:opacity-50 ${
            prominent
              ? "w-full justify-center border-accent bg-accent px-7 py-4 font-semibold text-black hover:border-text hover:bg-text"
              : "shrink-0 border-text px-5 py-3 text-text hover:border-accent hover:text-accent"
          }`}
        >
          {t("subscribe.cta")} <ArrowRight size={14} />
        </button>
      </div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <p
        className={`mt-3 text-xs ${prominent ? "text-text-muted" : "text-text-faint"}`}
      >
        {t("subscribe.note")}
      </p>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-text-muted">
          {t("subscribe.error")}{" "}
          <a
            href={`mailto:${bookingEmail}`}
            className="font-mono break-all text-accent hover:opacity-75"
          >
            {bookingEmail}
          </a>
        </p>
      )}
    </form>
  );
}
