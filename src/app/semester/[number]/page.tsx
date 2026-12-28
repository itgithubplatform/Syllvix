import { SemesterNavigatorView } from "@/components/semester/semester-navigator";

export default async function SemesterNumberPage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  const parsed = Number(number);
  return <SemesterNavigatorView initialNumber={Number.isFinite(parsed) ? parsed : undefined} />;
}
