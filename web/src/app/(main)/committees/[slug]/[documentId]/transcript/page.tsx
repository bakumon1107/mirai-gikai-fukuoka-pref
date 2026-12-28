import { permanentRedirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string; documentId: string }>;
};

/** 発言ごとのページは廃止した。共有済みのURLは会議のまとめへ送る */
export default async function CommitteeTranscriptPage({ params }: Props) {
  const { slug, documentId } = await params;
  permanentRedirect(
    `/committees/${encodeURIComponent(slug)}/${encodeURIComponent(documentId)}`
  );
}
