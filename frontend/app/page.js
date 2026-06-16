import { redirect } from "next/navigation";

/**
 * Root route ( / ) — immediately redirect to /notes.
 */
export default function Home() {
  redirect("/notes");
}
