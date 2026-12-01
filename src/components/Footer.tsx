import { Mail, Github, MapPin, Instagram } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TikTokIcon from '@/components/TikTokIcon';
import { WHATSAPP_URL, EMAIL, GITHUB_URL, LOCATION, INSTAGRAM_URL, TIKTOK_URL, navLinks } from '@/lib/data';
import Brand from '@/components/Brand';

export default function Footer() {
  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-neutral-200 bg-white overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <Brand size="sm" />
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
              Estudio de desarrollo web. Diseñamos y construimos tiendas online, sitios corporativos y sistemas a medida.
            </p>

            {/* Redes sociales */}
            <h4 className="text-xs font-semibold text-neutral-700 uppercase tracking-widest mt-7 mb-3">
              Síguenos
            </h4>
            <div className="flex flex-wrap gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-[44px] rounded-xl border border-white/15 bg-white/[0.05] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#DB5227] hover:bg-[#DB5227]/15"
              >
                <Instagram className="w-[18px] h-[18px] text-[#ff7a45]" />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 min-h-[44px] rounded-xl border border-white/15 bg-white/[0.05] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#DB5227] hover:bg-[#DB5227]/15"
              >
                <TikTokIcon size={18} />
                TikTok
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-4">
              Navegación
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-sm text-neutral-500 hover:text-primary-600 transition-colors duration-200 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-4">
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-500 hover:text-success-600 transition-colors"
              >
                <WhatsAppIcon size={16} className="w-4 h-4" />
                +57 314 685 6422
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-neutral-500 hover:text-primary-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {EMAIL}
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-500 hover:text-primary-600 transition-colors"
              >
                <Github className="w-4 h-4" />
                albertoposada500-coder
              </a>
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <MapPin className="w-4 h-4" />
                {LOCATION}
              </div>
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500 text-center sm:text-left">
            &copy; 2026 Nova Web — Engineering & Design by Alberto Posada. Todos los
            derechos reservados.
          </p>
          <p className="text-xs text-neutral-400">Hecho a mano en Cartagena, Colombia.</p>
        </div>
      </div>
    </footer>
  );
}
