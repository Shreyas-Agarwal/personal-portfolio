"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState, useTransition } from "react";
import { unlockPublication } from "./actions";

interface PublicationLockScreenProps {
  id: string;
  title: string;
}

export function PublicationLockScreen({ id, title }: PublicationLockScreenProps) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await unlockPublication(id, passcode);
      if (result.ok) {
        router.refresh();
      } else {
        setError(result.error ?? "Incorrect passcode.");
      }
    });
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-paper px-5 py-16">
      <div className="w-full max-w-sm border border-ink bg-paper p-8">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-alert">
          Private
        </span>
        <h1 className="mt-3 font-serif text-[2rem] font-normal leading-[1.1] text-ink">{title}</h1>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
          This publication isn't generally available. Enter the passcode you were given to read it.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            type="password"
            value={passcode}
            onChange={(e) => {
              setPasscode(e.target.value);
              setError(null);
            }}
            placeholder="Passcode"
            className="w-full border border-ink bg-paper px-4 py-3 font-mono text-sm text-ink outline-none placeholder:text-ink-3 focus:bg-paper-2"
          />

          {error && <p className="font-mono text-xs text-alert">{error}</p>}

          <button
            type="submit"
            disabled={isPending || !passcode}
            className="w-full bg-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] text-paper transition-colors hover:bg-ink-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isPending ? "Checking…" : "Unlock"}
          </button>
        </form>
      </div>
    </main>
  );
}
