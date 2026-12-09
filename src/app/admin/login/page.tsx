import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isLoggedIn()) redirect("/admin");

  return (
    <div className="mx-auto max-w-sm pt-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Login<span className="text-accent">.</span>
      </h1>
      <p className="mt-2 text-sm text-muted">管理画面に入るにはパスワードを入力してください。</p>
      <LoginForm />
    </div>
  );
}
