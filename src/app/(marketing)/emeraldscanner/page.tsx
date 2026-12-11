import type { Metadata } from "next";
import Link from "next/link";
import { EmeraldScannerClient } from "./emerald-scanner-client";

// Lo Scanner manda la foto del capo a un workflow n8n per l'analisi AI. n8n è
// spento dal 24/09/2026 (server Hetzner chiuso): il visitatore caricava una
// foto e riceveva un errore. Finché l'analisi non ha una nuova casa resta in
// manutenzione, fuori da menu, footer e sitemap. Per riaccenderlo: true qui,
// poi si rimettono i link in Navbar.tsx, Footer.tsx e sitemap.ts.
const SCANNER_ATTIVO = false;

export const metadata: Metadata = {
  title: "Scanner di Sostenibilità AI | Analizza i tuoi capi",
  description:
    "Usa lo scanner AI di Emeraldress per analizzare la sostenibilità dei tuoi capi di abbigliamento.",
  alternates: { canonical: "/emeraldscanner" },
  ...(SCANNER_ATTIVO ? {} : { robots: { index: false, follow: true } }),
};

export default function EmeraldScannerPage() {
  if (SCANNER_ATTIVO) return <EmeraldScannerClient />;

  return (
    <main className="bg-neutral-50 min-h-[75vh] relative overflow-hidden flex items-center justify-center px-4 pt-36 pb-24 font-sans">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute -top-20 -right-40 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute -bottom-32 -left-40 w-[420px] h-[420px] bg-emerald-200/30 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-xl text-center space-y-6">
        <p className="text-[11px] tracking-[0.3em] uppercase text-emerald-800 font-bold">
          Strumento in manutenzione
        </p>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight">
          Emerald{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400 italic">
            Scanner
          </span>
        </h1>
        <p className="text-neutral-600 leading-relaxed">
          Stiamo rinnovando l&apos;analisi dei capi e lo Scanner tornerà presto. Nel frattempo puoi
          scoprire come nasce la nostra fibra rigenerata.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/sostenibilita"
            className="h-12 px-8 rounded-full bg-emerald-950 hover:bg-emerald-900 text-white text-[11px] tracking-[0.25em] uppercase font-medium flex items-center justify-center transition-colors"
          >
            Sostenibilità
          </Link>
          <Link
            href="/collezioni"
            className="h-12 px-8 rounded-full border border-emerald-950 text-emerald-950 hover:bg-emerald-950 hover:text-white text-[11px] tracking-[0.25em] uppercase font-medium flex items-center justify-center transition-colors"
          >
            Collezioni
          </Link>
        </div>
      </div>
    </main>
  );
}
