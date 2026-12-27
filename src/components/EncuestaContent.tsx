"use client";

import SurveyForm from "@/components/SurveyForm";
import { useLanguage } from "@/context/LanguageContext";

export default function EncuestaContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <header className="mb-16 text-center">
        <span className="text-sm tracking-wider-label text-text-muted">
          {t("encuesta.eyebrow")}
        </span>
        <h1 className="font-display mt-4 text-4xl tracking-wide-label text-text sm:text-5xl">
          {t("encuesta.title")}
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-sm text-text-muted">
          {t("encuesta.desc")}
        </p>
      </header>

      <SurveyForm />
    </div>
  );
}
