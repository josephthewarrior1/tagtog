import type { Metadata } from "next";
import { ReferenceLanding } from "@/components/reference/ReferenceLanding";

export const metadata: Metadata = {
  title: "TAGTOG | Event management software",
  description: "Plan your event, manage guests, and coordinate your team with TAGTOG. Book a demo or talk to us about a custom project.",
};

export default function Home() {
  return <ReferenceLanding />;
}
