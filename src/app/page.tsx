import type { Metadata } from "next";
import { ReferenceLanding } from "@/components/reference/ReferenceLanding";

export const metadata: Metadata = {
  title: "TAGTOG | AI-assisted event planning",
  description: "Plan events with TAGTOG. Assign tasks, get AI summaries of project progress, and check in guests with QR codes.",
};

export default function Home() {
  return <ReferenceLanding />;
}
