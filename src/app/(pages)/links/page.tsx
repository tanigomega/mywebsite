import { redirect } from "next/navigation";

// リンクは About ページの一番下にまとめたので、前のURLで来た人はそちらへ送る
export default function LinksPage() {
  redirect("/about");
}
