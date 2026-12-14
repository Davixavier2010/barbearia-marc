import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut, Trash2, AlertCircle, Calendar } from 'lucide-react';
import {
  cancelAppointment,
  isSupabaseConfigured,
  listUserAppointments,
  supabase,
  type AppointmentRecord,
} from '../lib/supabase';
import { BARBERS, SERVICES } from '../data/barbershop';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string | null;
  userEmail: string | null;
  refreshTrigger: number;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  userId,
  userEmail,
  refreshTrigger,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  const loadAppointments = async () => {
    try {
      const items = await listUserAppointments(userId);
      setAppointments(items);
    } catch {
      setAppointments([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAppointments();
    }
  }, [isOpen, userId, refreshTrigger]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    setAuthMessage(null);
    setLoading(true);

    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setAuthMessage('Conta criada! Verifique seu e-mail para confirmar o acesso.');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Falha na autenticação.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleCancel = async (id: string) => {
    await cancelAppointment(id, userId);
    await loadAppointments();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="account-modal-title"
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
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#131417] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2
                  id="account-modal-title"
                  className="font-display text-3xl font-bold text-[#F4F4F2] uppercase"
                >
                  {userEmail ? 'Meus Agendamentos' : 'Área do Cliente'}
                </h2>
                <p className="mt-1 text-xs text-[#A1A6B0]">
                  {userEmail
                    ? `Conectado como ${userEmail}`
                    : 'Acesse para acompanhar e gerenciar seus horários'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar área do cliente"
                className="rounded-full border border-white/15 bg-[#1A1C20] p-2 text-[#A1A6B0] hover:text-[#F4F4F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isSupabaseConfigured && !userEmail && (
              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                {authError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}
                {authMessage && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                    {authMessage}
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="mb-1 block text-xs font-semibold text-[#A1A6B0]">
                    E-mail
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@exemplo.com"
                    className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                  />
                </div>
                <div>
                  <label htmlFor="auth-password" className="mb-1 block text-xs font-semibold text-[#A1A6B0]">
                    Senha
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full rounded-xl border border-white/15 bg-[#1A1C20] px-3.5 py-2.5 text-sm text-[#F4F4F2]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode((m) => (m === 'login' ? 'signup' : 'login'))}
                    className="text-xs font-semibold text-[#A1A6B0] underline underline-offset-4 hover:text-[#F4F4F2]"
                  >
                    {authMode === 'login' ? 'Criar nova conta' : 'Já tenho conta'}
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-[#E2E4E9] px-6 py-2.5 text-xs font-bold text-[#09090B] uppercase hover:bg-white"
                  >
                    {loading ? 'Aguarde...' : authMode === 'login' ? 'Entrar' : 'Cadastrar'}
                  </button>
                </div>
              </form>
            )}

            {userEmail && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1A1C20] px-3.5 py-1.5 text-xs font-semibold text-[#A1A6B0] hover:text-[#F4F4F2]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sair</span>
                </button>
              </div>
            )}

            {/* Appointments List */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold tracking-wider text-[#A1A6B0] uppercase">
                Histórico de Agendamentos
              </h3>

              {appointments.length === 0 ? (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#1A1C20] p-5 text-center">
                  <Calendar className="mx-auto h-6 w-6 text-[#A1A6B0]" />
                  <p className="mt-2 text-sm font-medium text-[#F4F4F2]">
                    Nenhum agendamento registrado ainda.
                  </p>
                  <p className="mt-1 text-xs text-[#A1A6B0]">
                    Clique em &ldquo;Agendar Horário&rdquo; para reservar sua cadeira.
                  </p>
                </div>
              ) : (
                <ul className="mt-3 space-y-3">
                  {appointments.map((apt) => {
                    const serviceName =
                      SERVICES.find((s) => s.id === apt.service_id)?.name ?? apt.service_id;
                    const barberName =
                      BARBERS.find((b) => b.id === apt.barber_id)?.name ?? 'Sem preferência';
                    return (
                      <li
                        key={apt.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#1A1C20] p-4"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#F4F4F2]">{serviceName}</p>
                          <p className="tabular-nums mt-0.5 text-xs text-[#A1A6B0]">
                            {apt.appointment_date} às {apt.appointment_time} • {barberName}
                          </p>
                          <span
                            className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              apt.status === 'cancelled'
                                ? 'bg-red-500/15 text-red-300'
                                : 'bg-emerald-500/15 text-emerald-300'
                            }`}
                          >
                            {apt.status === 'cancelled' ? 'Cancelado' : 'Confirmado'}
                          </span>
                        </div>
                        {apt.status !== 'cancelled' && (
                          <button
                            type="button"
                            onClick={() => handleCancel(apt.id)}
                            title="Cancelar agendamento"
                            aria-label="Cancelar agendamento"
                            className="rounded-full border border-white/15 p-2 text-[#A1A6B0] transition-colors hover:border-red-400/40 hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
