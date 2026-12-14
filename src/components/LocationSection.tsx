import React from 'react';
import { MapPin, Clock, Phone, ArrowUpRight, Navigation } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershop';
import { InstagramIcon } from './InstagramIcon';

export const LocationSection: React.FC = () => {
  return (
    <section id="localizacao" className="border-b border-white/10 bg-[#09090B] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5">
        <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-5xl">
          Endereço &amp; Horários
        </h2>
        <p className="mt-3 max-w-xl text-base text-[#A1A6B0]">
          Fácil acesso na Vila Ema em São José dos Campos. Chegue no horário e aproveite a
          experiência sem espera.
        </p>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-white/12 bg-[#131417] lg:grid-cols-2">
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E2E4E9]" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-[#A1A6B0] uppercase">
                    Endereço
                  </h3>
                  <p className="mt-1 text-base font-semibold text-[#F4F4F2]">
                    {BARBERSHOP_INFO.address.street}
                  </p>
                  <p className="text-sm text-[#A1A6B0]">
                    {BARBERSHOP_INFO.address.neighborhood}, {BARBERSHOP_INFO.address.city} -{' '}
                    {BARBERSHOP_INFO.address.state}, {BARBERSHOP_INFO.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E2E4E9]" />
                <div className="w-full">
                  <h3 className="text-xs font-bold tracking-wider text-[#A1A6B0] uppercase">
                    Horário de Funcionamento
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {BARBERSHOP_INFO.hours.map((item) => (
                      <li key={item.day} className="flex items-center justify-between gap-4">
                        <span className="text-[#A1A6B0]">{item.day}</span>
                        <span
                          className={`tabular-nums font-semibold ${
                            item.isOpen ? 'text-[#F4F4F2]' : 'text-[#6E737D]'
                          }`}
                        >
                          {item.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E2E4E9]" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-[#A1A6B0] uppercase">
                    WhatsApp &amp; Redes
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm">
                    <a
                      href={BARBERSHOP_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular-nums font-semibold text-[#F4F4F2] underline decoration-white/25 underline-offset-4 hover:decoration-white"
                    >
                      {BARBERSHOP_INFO.phone}
                    </a>
                    <a
                      href={BARBERSHOP_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#F4F4F2] underline decoration-white/25 underline-offset-4 hover:decoration-white"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      {BARBERSHOP_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={BARBERSHOP_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E2E4E9] px-5 py-2.5 text-xs font-bold text-[#09090B] uppercase transition-colors hover:bg-white"
              >
                <span>Abrir Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BARBERSHOP_INFO.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1A1C20] px-5 py-2.5 text-xs font-bold text-[#F4F4F2] uppercase transition-colors hover:border-white/40"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Traçar Rota</span>
              </a>
            </div>
          </div>

          <div className="min-h-[340px] border-t border-white/10 bg-[#1A1C20] lg:border-t-0 lg:border-l">
            <iframe
              title="Mapa da Barbearia Marc na Vila Ema, São José dos Campos"
              src={BARBERSHOP_INFO.address.embedUrl}
              className="h-full min-h-[340px] w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
