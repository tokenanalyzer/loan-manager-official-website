"use client";

import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/content/company";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grad-depth text-white min-h-panel flex items-center">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-32">
        <p className="font-mono text-mono-label uppercase text-blue-300">Something went wrong</p>
        <h1 className="mt-8 text-display max-w-[18ch]">This page did not load correctly.</h1>
        <p className="mt-6 text-body-lg text-white/70 measure">
          The fault is ours, not yours. Try again — and if it keeps happening,
          WhatsApp or call us and we will pick it up straight away.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button onClick={reset} size="lg">Try again</Button>
          <Button href={COMPANY.contact.whatsappHref} size="lg" variant="onDark">WhatsApp</Button>
          <Button href={COMPANY.contact.phoneHref} size="lg" variant="onDark">{COMPANY.contact.phone}</Button>
        </div>
      </div>
    </div>
  );
}
