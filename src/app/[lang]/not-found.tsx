"use client";

import { useLang } from "@/components/link";
import { NotFoundBlock } from "@/components/not-found";

export default function NotFound() {
  const lang = useLang();
  return (
    <section className="grid min-h-[80svh] place-items-center pt-32 pb-24">
      <div className="container-site">
        <NotFoundBlock lang={lang} />
      </div>
    </section>
  );
}
