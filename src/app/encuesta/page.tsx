import type { Metadata } from "next";
import EncuestaContent from "@/components/EncuestaContent";

export const metadata: Metadata = {
  title: "Encuesta — The Antarctica Project",
  description:
    "Cuéntanos cómo escuchas a The Antarctica Project y qué te gustaría ver de la banda.",
};

export default function EncuestaPage() {
  return <EncuestaContent />;
}
