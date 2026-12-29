import { notFound, redirect } from "next/navigation";
import { getWork, works } from "@/data/works";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

// 作品は一覧の中で開く形にしたので、前の個別ページのURLで来た人はそちらへ送る
export default async function WorkDetailPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  if (!getWork(slug)) notFound();
  redirect(`/works#${slug}`);
}
