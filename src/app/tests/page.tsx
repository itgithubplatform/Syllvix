import { redirect } from "next/navigation";

export default function TestsIndexPage() {
  redirect("/tests/new");
}
