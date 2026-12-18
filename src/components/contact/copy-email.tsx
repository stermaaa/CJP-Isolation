"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Copie l'adresse e-mail dans le presse-papiers, avec confirmation visible. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-2.5 sm:px-3 text-sm font-medium text-anthracite ring-1 ring-border transition-colors hover:bg-sand"
    >
      {copied ? <Check className="size-4 text-orange-deep" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite" className="max-sm:sr-only">{copied ? "Copiée" : "Copier"}</span>
    </button>
  );
}
