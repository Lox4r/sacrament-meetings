import type { Metadata } from "next";
import { requireAuth } from "@/lib/require-auth";
import NewMeetingForm from "@/components/NewMeetingForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Create Meeting",
  description: "Create a new sacrament meeting program.",
};

export default async function NewMeetingPage() {
  await requireAuth();

  return <NewMeetingForm />;
}
