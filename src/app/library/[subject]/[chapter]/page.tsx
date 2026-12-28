import { ChapterReaderView } from "@/components/library/chapter-reader";

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject, chapter } = await params;
  return <ChapterReaderView subjectSlug={subject} chapterSlug={chapter} />;
}
