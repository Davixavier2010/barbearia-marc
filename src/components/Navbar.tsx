import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, User } from 'lucide-react';
import { MarcEmblem } from './MarcEmblem';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAccount: () => void;
  userEmail: string | null;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#barbeiros', label: 'Barbeiros' },
  { href: '#ambiente', label: 'Ambiente' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Localização' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenAccount,
  userEmail,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-5 py-3.5">
        <a
          href="#inicio"
          className="flex items-center gap-3 text-[#F4F4F2] transition-opacity hover:opacity-90"
        >
          <MarcEmblem size={40} />
          <div className="leading-none">
            <span className="font-display block text-xl font-bold tracking-wider uppercase">
              Barbearia Marc
            </span>
            <span className="text-[11px] font-medium tracking-widest text-[#A1A6B0] uppercase">
              Vila Ema • Desde 2017
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A6B0] transition-colors hover:text-[#F4F4F2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131417] px-4 py-2 text-xs font-semibold text-[#F4F4F2] transition-colors hover:border-white/30 hover:bg-[#1A1C20]"
          >
            <User className="h-3.5 w-3.5 text-[#A1A6B0]" />
            <span>{userEmail ? 'Meus Horários' : 'Minha Conta'}</span>
          </button>

          <motion.button
            type="button"
            onClick={onOpenBooking}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#E2E4E9] px-5 py-2.5 text-xs font-bold tracking-wide text-[#09090B] uppercase transition-colors hover:bg-white"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Agendar Horário</span>
          </motion.button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#131417] text-[#F4F4F2] md:hidden"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#09090B] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#A1A6B0] transition-colors hover:bg-[#131417] hover:text-[#F4F4F2]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccount();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#131417] px-4 py-2.5 text-sm font-semibold text-[#F4F4F2]"
                >
                  <User className="h-4 w-4 text-[#A1A6B0]" />
                  <span>{userEmail ? 'Meus Horários' : 'Minha Conta'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E2E4E9] px-5 py-3 text-sm font-bold text-[#09090B] uppercase"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Agendar Horário</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
