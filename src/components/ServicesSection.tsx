import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Clock, ChevronDown, Calendar } from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/barbershop';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'Todos' | ServiceCategory>('Todos');

  const featuredServices = SERVICES.filter((s) => s.featured);
  const otherServices = SERVICES.filter((s) =>
    activeCategory === 'Todos' ? true : s.category === activeCategory
  );

  return (
    <section id="servicos" className="border-b border-white/10 bg-[#09090B] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-5xl">
              Serviços &amp; Valores
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A1A6B0]">
              Tabela oficial com duração real de cada atendimento. Escolha o procedimento e garanta
              seu horário com João Paulo ou Pedro.
            </p>
          </div>
          <span className="tabular-nums text-xs font-semibold tracking-wider text-[#A1A6B0] uppercase">
            {SERVICES.length} serviços disponíveis
          </span>
        </div>

        {/* 3 Featured Signature Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredServices.map((service: ServiceItem) => {
            const isPopular = Boolean(service.mostPopular);
            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className={`flex flex-col justify-between rounded-2xl p-6 transition-colors ${
                  isPopular
                    ? 'border border-[#D49B4B]/60 bg-[#131417]'
                    : 'border border-white/12 bg-[#131417] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A6B0]">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="tabular-nums">{service.durationLabel}</span>
                    </span>
                    {isPopular && (
                      <span className="rounded-full bg-[#D49B4B]/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#D49B4B] uppercase">
                        Mais Pedido
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-bold text-[#F4F4F2] uppercase">
                    {service.name}
                  </h3>

                  {service.description && (
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A6B0]">
                      {service.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="tabular-nums font-display text-3xl font-bold text-[#F4F4F2]">
                    {service.priceLabel}
                  </span>
                  <motion.button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    whileTap={{ scale: 0.96 }}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase transition-colors ${
                      isPopular
                        ? 'bg-[#E2E4E9] text-[#09090B] hover:bg-white'
                        : 'border border-white/20 bg-[#1A1C20] text-[#F4F4F2] hover:border-white/40'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Agendar</span>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Toggle Full Menu */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#131417] px-6 py-3 text-sm font-semibold text-[#F4F4F2] transition-colors hover:border-white/30 hover:bg-[#1A1C20]"
          >
            <span>
              {showAll
                ? 'Ocultar tabela completa'
                : `Ver todos os procedimentos (${SERVICES.length})`}
            </span>
            <motion.span
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChevronDown className="h-4 w-4 text-[#A1A6B0]" />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 rounded-2xl border border-white/12 bg-[#131417] p-5 sm:p-7">
                {/* Category Filter Tabs with shared layout indicator */}
                <LayoutGroup>
                  <div className="flex flex-wrap gap-2 border-b border-white/10 pb-5">
                    {(['Todos', ...SERVICE_CATEGORIES] as const).map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                            active ? 'text-[#09090B]' : 'text-[#A1A6B0] hover:text-[#F4F4F2]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="serviceCategoryPill"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#E2E4E9]"
                            />
                          )}
                          <span className="relative z-10">{cat}</span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>

                {/* Service Rows */}
                <div className="mt-4 divide-y divide-white/8">
                  {otherServices.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-sm font-semibold text-[#F4F4F2]">{item.name}</span>
                          <span className="rounded-full border border-white/10 bg-[#1A1C20] px-2.5 py-0.5 text-[11px] text-[#A1A6B0]">
                            {item.category}
                          </span>
                        </div>
                        {item.description && (
                          <p className="mt-0.5 text-xs text-[#A1A6B0]">{item.description}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-5 sm:justify-end">
                        <span className="tabular-nums text-xs text-[#A1A6B0]">
                          {item.durationLabel}
                        </span>
                        <span className="tabular-nums min-w-[82px] text-right text-sm font-bold text-[#F4F4F2]">
                          {item.priceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectService(item.id)}
                          className="rounded-full border border-white/15 bg-[#1A1C20] px-3.5 py-1.5 text-xs font-semibold text-[#F4F4F2] transition-colors hover:border-white/35 hover:bg-[#22252B]"
                        >
                          Agendar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
