import { TestRunnerView } from "@/components/tests/test-runner";

export default async function TestAttemptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TestRunnerView testId={id} />;
}
