import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { BARBERS, BARBERSHOP_INFO, SERVICES } from '../data/barbershop';
import { createAppointment } from '../lib/supabase';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialBarberId?: string;
  userId: string | null;
  onAppointmentCreated: () => void;
}

function getNextValidDate(): string {
  const date = new Date();
  // If Sunday (0), advance to Monday
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function generateTimeSlots(dateStr: string): string[] {
  if (!dateStr) return [];
  const [year, month, day] = dateStr.split('-').map(Number);
  const dayOfWeek = new Date(year, month - 1, day).getDay();
  if (dayOfWeek === 0) return []; // Closed on Sunday

  const endHour = dayOfWeek === 6 ? 15 : 18; // Sat until 16:00 (last slot 15:30), Mon-Fri until 19:00
  const slots: string[] = [];
  for (let h = 9; h <= endHour; h += 1) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
    slots.push(`${String(h).padStart(2, '0')}:30`);
  }
  return slots;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  initialBarberId,
  userId,
  onAppointmentCreated,
}) => {
  const [serviceId, setServiceId] = useState(initialServiceId || 'cabelo-barba');
  const [barberId, setBarberId] = useState<string>(initialBarberId || 'joao-paulo');
  const [date, setDate] = useState<string>(getNextValidDate);
  const [time, setTime] = useState<string>('10:00');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    id: string;
    persistedIn: 'supabase' | 'local';
  } | null>(null);

  useEffect(() => {
    if (initialServiceId) setServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    if (initialBarberId) setBarberId(initialBarberId);
  }, [initialBarberId]);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setConfirmed(null);
    }
  }, [isOpen]);

  const timeSlots = useMemo(() => generateTimeSlots(date), [date]);
  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0],
    [serviceId]
  );

  useEffect(() => {
    if (timeSlots.length > 0 && !timeSlots.includes(time)) {
      setTime(timeSlots[0]);
    }
  }, [timeSlots, time]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (timeSlots.length === 0) {
      setError('A Barbearia Marc não abre aos domingos. Escolha de segunda a sábado.');
      return;
    }
    if (clientName.trim().length < 2) {
      setError('Informe seu nome completo.');
      return;
    }
    if (clientPhone.replace(/\D/g, '').length < 10) {
      setError('Informe um WhatsApp válido com DDD.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await createAppointment({
        clientName,
        clientPhone,
        serviceId,
        barberId: barberId === 'any' ? null : barberId,
        appointmentDate: date,
        appointmentTime: time,
        notes,
        userId,
      });
      setConfirmed({ id: result.data.id, persistedIn: result.persistedIn });
      onAppointmentCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao confirmar agendamento.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappConfirmUrl = useMemo(() => {
    const barberName =
      barberId === 'any'
        ? 'Sem preferência'
        : BARBERS.find((b) => b.id === barberId)?.name || 'Equipe';
    const text = `Olá! Acabei de solicitar um agendamento na Barbearia Marc:\n• Serviço: ${selectedService.name} (${selectedService.priceLabel})\n• Barbeiro: ${barberName}\n• Data: ${date} às ${time}\n• Nome: ${clientName}`;
    return `https://wa.me/5512981492748?text=${encodeURIComponent(text)}`;
  }, [barberId, selectedService, date, time, clientName]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#131417] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-display text-3xl font-bold text-[#F4F4F2] uppercase"
                >
                  Agendar Horário
                </h2>
                <p className="mt-1 text-xs text-[#A1A6B0]">
                  Av. Heitor Villa Lobos, 1586 — Vila Ema, SJC
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela de agendamento"
                className="rounded-full border border-white/15 bg-[#1A1C20] p-2 text-[#A1A6B0] transition-colors hover:text-[#F4F4F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display mt-4 text-3xl font-bold text-[#F4F4F2] uppercase">
                  Horário Solicitado
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#A1A6B0]">
                  Seu pedido para <strong className="text-[#F4F4F2]">{selectedService.name}</strong>{' '}
                  em <span className="tabular-nums text-[#F4F4F2]">{date}</span> às{' '}
                  <span className="tabular-nums text-[#F4F4F2]">{time}</span> foi registrado
                  {confirmed.persistedIn === 'supabase' ? ' no banco de dados' : ' localmente'}.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-[#09090B] uppercase transition-opacity hover:opacity-90"
                  >
                    <span>Confirmar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={BARBERSHOP_INFO.barberProUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1A1C20] px-6 py-3 text-xs font-bold text-[#F4F4F2] uppercase hover:border-white/40"
                  >
                    <span>Abrir BarberPRO</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                  >
                    Procedimento
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.priceLabel} ({s.durationLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-barber"
                    className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                  >
                    Barbeiro
                  </label>
                  <select
                    id="booking-barber"
                    value={barberId}
                    onChange={(e) => setBarberId(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                  >
                    {BARBERS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                    <option value="any">Sem preferência</option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                    >
                      Data (Seg a Sáb)
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={getNextValidDate()}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="tabular-nums w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                    >
                      Horário
                    </label>
                    {timeSlots.length > 0 ? (
                      <select
                        id="booking-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="tabular-nums w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                        Fechado aos domingos
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                    >
                      Seu Nome
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ex: Lucas Silva"
                      required
                      maxLength={120}
                      className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2] placeholder:text-[#6E737D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                    >
                      WhatsApp (com DDD)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="(12) 99999-9999"
                      required
                      maxLength={30}
                      className="tabular-nums w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2] placeholder:text-[#6E737D]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-xs font-semibold text-[#A1A6B0]"
                  >
                    Observações (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferência de corte, navalha ou detalhes..."
                    maxLength={500}
                    className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2 text-sm text-[#F4F4F2] placeholder:text-[#6E737D]"
                  />
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs text-[#A1A6B0]">
                    Total estimado:{' '}
                    <span className="tabular-nums font-bold text-[#F4F4F2]">
                      {selectedService.priceLabel}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || timeSlots.length === 0}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E2E4E9] px-6 py-3 text-xs font-bold text-[#09090B] uppercase transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{submitting ? 'Enviando...' : 'Confirmar Agendamento'}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
