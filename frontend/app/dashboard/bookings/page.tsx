"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import TravelBookings from '@/components/dashboard/TravelBookings'
import { isLoggedIn } from '@/lib/auth';

export default function MyTripsPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace('/auth');
    }
  }, [router]);

  return (
  
  <>
  <TravelBookings/>
  </>
  );
}
