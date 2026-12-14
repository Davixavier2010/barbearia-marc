import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BarbersSection } from './components/BarbersSection';
import { StudioSection } from './components/StudioSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AccountModal } from './components/AccountModal';
import { supabase } from './lib/supabase';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedBarberId, setSelectedBarberId] = useState<string | undefined>(undefined);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUserId(data.session?.user?.id ?? null);
      setUserEmail(data.session?.user?.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
      setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const openBookingWithService = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setBookingOpen(true);
  };

  const openBookingWithBarber = (barberId: string) => {
    setSelectedBarberId(barberId);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F2]">
        <Navbar
          onOpenBooking={() => openBookingWithService()}
          onOpenAccount={() => setAccountOpen(true)}
          userEmail={userEmail}
        />

        <main>
          <Hero onOpenBooking={() => openBookingWithService()} />
          <ServicesSection onSelectService={(id) => openBookingWithService(id)} />
          <BarbersSection onSelectBarber={openBookingWithBarber} />
          <StudioSection />
          <ReviewsSection />
          <LocationSection />
        </main>

        <Footer onOpenBooking={() => openBookingWithService()} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialServiceId={selectedServiceId}
          initialBarberId={selectedBarberId}
          userId={userId}
          onAppointmentCreated={() => setRefreshTrigger((n) => n + 1)}
        />

        <AccountModal
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
          userId={userId}
          userEmail={userEmail}
          refreshTrigger={refreshTrigger}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
