import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershop';
import { MarcEmblem } from './MarcEmblem';
import { InstagramIcon } from './InstagramIcon';

const CURRENT_YEAR = 2026;

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <>
      <footer className="bg-[#09090B]">
        {/* Pre-footer Persuasion CTA */}
        <div className="border-b border-white/10 bg-[#131417]">
          <div className="mx-auto flex max-w-[1140px] flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-[#F4F4F2] uppercase sm:text-4xl">
                Hora marcada. Sem espera.
              </h2>
              <p className="mt-2 text-sm text-[#A1A6B0]">
                Reserve seu horário online ou diretamente pelo aplicativo BarberPRO.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.button
                type="button"
                onClick={onOpenBooking}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#E2E4E9] px-6 py-3 text-xs font-bold text-[#09090B] uppercase transition-colors hover:bg-white"
              >
                <Calendar className="h-4 w-4" />
                <span>Agendar Agora</span>
              </motion.button>
              <a
                href={BARBERSHOP_INFO.barberProUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1A1C20] px-5 py-3 text-xs font-bold text-[#F4F4F2] uppercase transition-colors hover:border-white/40"
              >
                <span>Abrir BarberPRO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[#A1A6B0] sm:flex-row">
          <div className="flex items-center gap-3">
            <MarcEmblem size={32} />
            <span>
              © {CURRENT_YEAR} {BARBERSHOP_INFO.legalName} • Desde{' '}
              {BARBERSHOP_INFO.foundedYear} • Vila Ema, SJC
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={BARBERSHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F2]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>{BARBERSHOP_INFO.instagramHandle}</span>
            </a>
            <a
              href={BARBERSHOP_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F2]"
            >
              WhatsApp {BARBERSHOP_INFO.phone}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <motion.a
        href={BARBERSHOP_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar ou tirar dúvidas pelo WhatsApp da Barbearia Marc"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#09090B] shadow-lg shadow-black/40 transition-colors hover:bg-[#20bd5a]"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </motion.a>
    </>
  );
};
