import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershop';
import { MarcEmblem } from './MarcEmblem';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/10"
    >
      {/* Full-bleed architectural background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-barbershop.jpg"
          alt="Interior da Barbearia Marc com paredes em cimento queimado, cadeiras clássicas em couro preto e espelhos amplos"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #09090B 0%, rgba(9,9,11,0.86) 48%, rgba(9,9,11,0.45) 100%), linear-gradient(180deg, rgba(9,9,11,0.35) 0%, #09090B 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 py-20 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#131417]/85 px-3.5 py-1.5 backdrop-blur-md">
              <div className="flex items-center gap-0.5 text-[#D49B4B]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="tabular-nums text-xs font-semibold text-[#F4F4F2]">
                {BARBERSHOP_INFO.googleRating.toFixed(1)} no Google ({BARBERSHOP_INFO.googleReviewCount} avaliações)
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.94] font-extrabold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-6xl md:text-7xl">
              Clássico no ofício. Urbano no estilo.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A6B0] sm:text-lg">
              Na Vila Ema, em São José dos Campos, unimos precisão na tesoura, degradê limpo e
              barba com toalha quente em um ambiente climatizado e pensado nos detalhes desde 2017.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={onOpenBooking}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#E2E4E9] px-7 py-3.5 text-sm font-bold tracking-wide text-[#09090B] uppercase transition-colors hover:bg-white"
              >
                <Calendar className="h-4 w-4" />
                <span>Agendar Horário</span>
              </motion.button>

              <a
                href={BARBERSHOP_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#131417]/80 px-6 py-3.5 text-sm font-semibold text-[#F4F4F2] backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#1A1C20]"
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A6B0]" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#A1A6B0]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#E2E4E9]" />
                Av. Heitor Villa Lobos, 1586 — Vila Ema, SJC
              </span>
              <span className="tabular-nums">Seg a Sex 09h–19h • Sáb 09h–16h</span>
            </div>
          </motion.div>

          {/* Architectural Brand Emblem Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-end lg:flex"
          >
            <div className="w-full max-w-sm rounded-2xl border border-white/12 bg-[#131417]/85 p-7 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <MarcEmblem size={68} />
                <div>
                  <p className="font-display text-2xl font-bold tracking-wide text-[#F4F4F2] uppercase">
                    Barbearia Marc
                  </p>
                  <p className="text-xs font-medium text-[#A1A6B0]">
                    Atendimento por João Paulo Caetano &amp; Pedro
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#A1A6B0]">Cabelo</span>
                  <span className="tabular-nums font-semibold text-[#F4F4F2]">R$ 50,00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A1A6B0]">Barba com toalha quente</span>
                  <span className="tabular-nums font-semibold text-[#F4F4F2]">R$ 45,00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A1A6B0]">Combo Cabelo + Barba</span>
                  <span className="tabular-nums font-semibold text-[#D49B4B]">R$ 70,00</span>
                </div>
              </div>

              <a
                href={BARBERSHOP_INFO.barberProUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#1A1C20] px-4 py-2.5 text-xs font-semibold text-[#F4F4F2] transition-colors hover:border-white/30"
              >
                <span>Abrir no BarberPRO</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A6B0]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
