import { PaperViewer } from "@/components/exams/paper-viewer";

export default async function PaperPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PaperViewer paperId={id} />;
}
