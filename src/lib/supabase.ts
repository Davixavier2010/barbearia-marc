import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const isSupabaseConfigured =
  isValidHttpUrl(supabaseUrl) &&
  Boolean(supabaseKey) &&
  !supabaseUrl.includes('your-project-ref') &&
  !supabaseKey?.includes('your-publishable');

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface AppointmentRecord {
  id: string;
  user_id?: string | null;
  client_name: string;
  client_phone: string;
  service_id: string;
  barber_id: string | null;
  appointment_date: string;
  appointment_time: string;
  notes: string | null;
  status: 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
}

const LOCAL_STORAGE_KEY = 'barbearia_marc_appointments_v1';

function readLocalAppointments(): AppointmentRecord[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalAppointments(items: AppointmentRecord[]) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export async function createAppointment(input: {
  clientName: string;
  clientPhone: string;
  serviceId: string;
  barberId: string | null;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
  userId?: string | null;
}): Promise<{ data: AppointmentRecord; persistedIn: 'supabase' | 'local' }> {
  const cleanName = input.clientName.trim();
  const cleanPhone = input.clientPhone.trim();
  const cleanNotes = input.notes?.trim() || null;

  if (supabase) {
    const { data, error } = await supabase
      .from('appointments')
      .insert({
        user_id: input.userId ?? null,
        client_name: cleanName,
        client_phone: cleanPhone,
        service_id: input.serviceId,
        barber_id: input.barberId,
        appointment_date: input.appointmentDate,
        appointment_time: input.appointmentTime,
        notes: cleanNotes,
        status: 'confirmed',
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message || 'Não foi possível concluir o agendamento.');
    }

    return { data: data as AppointmentRecord, persistedIn: 'supabase' };
  }

  // Fallback local persistence when Supabase env vars are not yet configured
  const record: AppointmentRecord = {
    id: crypto.randomUUID(),
    user_id: input.userId ?? null,
    client_name: cleanName,
    client_phone: cleanPhone,
    service_id: input.serviceId,
    barber_id: input.barberId,
    appointment_date: input.appointmentDate,
    appointment_time: input.appointmentTime,
    notes: cleanNotes,
    status: 'confirmed',
    created_at: new Date().toISOString(),
  };

  const existing = readLocalAppointments();
  writeLocalAppointments([record, ...existing]);
  return { data: record, persistedIn: 'local' };
}

export async function listUserAppointments(userId: string | null): Promise<AppointmentRecord[]> {
  if (supabase && userId) {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', userId)
      .order('appointment_date', { ascending: true })
      .order('appointment_time', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }
    return (data ?? []) as AppointmentRecord[];
  }

  return readLocalAppointments();
}

export async function cancelAppointment(id: string, userId: string | null): Promise<void> {
  if (supabase && userId) {
    const { error } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      throw new Error(error.message);
    }
    return;
  }

  const updated = readLocalAppointments().map((item) =>
    item.id === id ? { ...item, status: 'cancelled' as const } : item
  );
  writeLocalAppointments(updated);
}
