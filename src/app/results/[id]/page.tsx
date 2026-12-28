import { TestResultsView } from "@/components/tests/test-results";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TestResultsView testId={id} />;
}
