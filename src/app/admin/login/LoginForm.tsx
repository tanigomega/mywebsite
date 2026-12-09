"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="font-mono text-xs text-muted">password</span>
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          className="mt-2 block w-full rounded border border-line bg-panel px-3 py-2.5 outline-none focus:border-accent"
        />
      </label>
      {state?.error && (
        <p role="alert" className="text-sm text-red-400">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded bg-accent px-4 py-2.5 font-mono text-sm font-semibold text-canvas transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {pending ? "checking..." : "login"}
      </button>
    </form>
  );
}
