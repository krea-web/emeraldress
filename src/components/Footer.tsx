import Link from "next/link";
import { Instagram, Youtube, Mail } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#e4ffec] text-emerald-950 pt-20 pb-10 border-t border-emerald-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-1 space-y-6">
            <h3 className="font-serif text-2xl tracking-[0.1em] text-emerald-950">EMERALDRESS</h3>
            <p className="text-sm text-emerald-800/80 leading-relaxed font-sans max-w-xs">
              Ridefiniamo il lusso attraverso la <strong>sostenibilità</strong> e l&apos;<strong>artigianato italiano</strong>. Ogni capo è una promessa al
              pianeta e un omaggio alla <strong>bellezza</strong>.
            </p>
            <div className="flex items-center gap-4">
              <SocialIcon icon={<Instagram className="w-5 h-5" />} href="https://www.instagram.com/emeraldress_/" />
              <SocialIcon
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                }
                href="https://www.tiktok.com/@emeraldress"
              />
              <SocialIcon icon={<Youtube className="w-5 h-5" />} href="https://www.youtube.com/@emeraldress" />
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-emerald-900 mb-6">Esplora</h4>
            <ul className="space-y-4">
              <FooterLink href="/collezioni" label="Collezioni" />
              <FooterLink href="/sostenibilita" label="Sostenibilità" />
              <FooterLink href="/chi-siamo" label="Chi Siamo" />
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-emerald-900 mb-6">Supporto</h4>
            <ul className="space-y-4">
              <FooterLink href="/faq" label="FAQ & Spedizioni" />
              <FooterLink href="/resi" label="Politica di Reso" />
              <FooterLink href="/privacy" label="Privacy Policy" />
              <FooterLink href="/termini" label="Termini e Condizioni" />
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-emerald-900 mb-6">Contatti</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <Mail className="w-5 h-5 text-emerald-700 group-hover:text-emerald-500 transition-colors" />
                <a
                  href="mailto:emeraldresshop@gmail.com"
                  className="text-sm text-emerald-800/80 font-sans group-hover:text-emerald-950 transition-colors"
                >
                  emeraldresshop@gmail.com
                </a>
              </div>
              <p className="text-[10px] text-emerald-700/60 font-sans italic">
                Disponibili per consulenze online e assistenza esclusiva.
              </p>
              <div className="pt-4 border-t border-emerald-900/10">
                <h5 className="text-xs tracking-[0.2em] uppercase font-bold text-emerald-900 mb-3">
                  Newsletter
                </h5>
                <NewsletterSignup />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-900/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs text-emerald-900/50 font-sans tracking-wide">
            © {currentYear} EMERALDRESS. Tutti i diritti riservati.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-xs text-emerald-900/50 font-sans">
              Designed by{" "}
              <span className="text-emerald-600 font-bold hover:text-emerald-900 transition-colors cursor-pointer">
                @KREA
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, label }: { href: string; label: string }) => (
  <li>
    <Link
      href={href}
      className="group flex items-center gap-2 text-sm text-emerald-800/70 hover:text-emerald-950 transition-colors font-sans"
    >
      <span className="w-0 group-hover:w-2 h-px bg-emerald-500 transition-all duration-300"></span>
      {label}
    </Link>
  </li>
);

const SocialIcon = ({ icon, href }: { icon: React.ReactNode; href: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-white/50 border border-emerald-200 flex items-center justify-center text-emerald-700 hover:bg-emerald-950 hover:text-[#e4ffec] hover:border-emerald-950 transition-all duration-300"
  >
    {icon}
  </a>
);

export default Footer;
