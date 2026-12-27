import { notFound } from "next/navigation";

// With two root layouts, unknown URLs need a route to reach not-found.tsx.
export default function Page() {
  notFound();
}
