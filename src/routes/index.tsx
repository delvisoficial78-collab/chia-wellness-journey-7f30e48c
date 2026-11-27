import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { mountFunnel } from "@/lib/funnel-engine";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Monjaro de Chia — Protocolo Personalizado" },
      {
        name: "description",
        content: "Responda em 2 minutos e receba sua combinação personalizada do Monjaro de Chia.",
      },
      { property: "og:title", content: "Monjaro de Chia — Protocolo Personalizado" },
      {
        property: "og:description",
        content: "Responda em 2 minutos e receba sua combinação personalizada do Monjaro de Chia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FunnelPage,
});

function FunnelPage() {
  const shellRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shellRef.current || !barRef.current) return;
    return mountFunnel(shellRef.current, barRef.current);
  }, []);

  return (
    <>
      <div id="app">
        <main className="shell" id="shell" ref={shellRef} />
      </div>
      <div className="actionbar" id="bar" ref={barRef} hidden />
    </>
  );
}
