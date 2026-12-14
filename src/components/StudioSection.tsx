import React from 'react';
import { Wind, Music, Coffee, Accessibility, ArrowUpRight } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershop';
import { InstagramIcon } from './InstagramIcon';

const AMENITY_ICONS = [Wind, Music, Coffee, Accessibility];

export const StudioSection: React.FC = () => {
  return (
    <section id="ambiente" className="border-b border-white/10 bg-[#09090B] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-5xl">
              Ambiente &amp; Estrutura
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#A1A6B0]">
              Arquitetura em cimento queimado, cadeiras clássicas em couro preto e iluminação
              pensada para o máximo conforto na Vila Ema.
            </p>
          </div>
          <a
            href={BARBERSHOP_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#131417] px-5 py-2.5 text-xs font-semibold text-[#F4F4F2] transition-colors hover:border-white/35 hover:bg-[#1A1C20]"
          >
            <InstagramIcon className="h-4 w-4 text-[#E2E4E9]" />
            <span>{BARBERSHOP_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A6B0]" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#131417]">
            <img
              src="/images/studio-chairs.jpg"
              alt="Bancada de trabalho da Barbearia Marc com navalha de aço escovado, tesouras e cadeira em couro preto"
              className="aspect-[4/3] h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {BARBERSHOP_INFO.amenities.map((amenity, idx) => {
                const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
                return (
                  <div
                    key={amenity.label}
                    className="flex items-start gap-4 rounded-2xl border border-white/12 bg-[#131417] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1A1C20] text-[#E2E4E9]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#F4F4F2]">{amenity.label}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A6B0]">
                        {amenity.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href={BARBERSHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#131417] p-5 transition-colors hover:border-white/30 hover:bg-[#1A1C20]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E2E4E9] text-[#09090B]">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#F4F4F2]">
                    Acompanhe cortes reais no Instagram
                  </p>
                  <p className="text-xs text-[#A1A6B0]">
                    {BARBERSHOP_INFO.instagramHandle} • Atualizações e horários
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#A1A6B0]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
