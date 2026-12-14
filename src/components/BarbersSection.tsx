import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Calendar } from 'lucide-react';
import { BARBERS } from '../data/barbershop';

interface BarbersSectionProps {
  onSelectBarber: (barberId: string) => void;
}

export const BarbersSection: React.FC<BarbersSectionProps> = ({ onSelectBarber }) => {
  return (
    <section id="barbeiros" className="border-b border-white/10 bg-[#131417] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#09090B]">
            <img
              src="/images/barber-craft.jpg"
              alt="Barbeiro da Barbearia Marc realizando acabamento de precisão em cliente"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-5xl">
              Mestres da Navalha
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A6B0]">
              Na Barbearia Marc, cada cadeira tem atendimento direto, sem pressa e com leitura
              individual do seu estilo. Escolha o profissional de sua preferência para o próximo
              corte.
            </p>

            <div className="mt-8 space-y-4">
              {BARBERS.map((barber) => (
                <motion.div
                  key={barber.id}
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="rounded-2xl border border-white/12 bg-[#1A1C20] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#F4F4F2] uppercase">
                        {barber.name}
                      </h3>
                      <p className="text-xs font-medium text-[#A1A6B0]">{barber.role}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectBarber(barber.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E2E4E9] px-4 py-2 text-xs font-bold text-[#09090B] uppercase transition-colors hover:bg-white"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Agendar com {barber.shortName}</span>
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A6B0]">{barber.bio}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {barber.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#131417] px-3 py-1 text-xs font-medium text-[#F4F4F2]"
                      >
                        <Scissors className="h-3 w-3 text-[#A1A6B0]" />
                        {spec}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
