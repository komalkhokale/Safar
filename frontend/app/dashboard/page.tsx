
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ShortcutsCard from '@/components/layout/dashboard/ShortcutsCard';
import { isLoggedIn } from '@/lib/auth';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace('/auth');
    }
  }, [router]);

  return (
    <div className="p-8">
      <div className="max-w-4xl">
       
        <ShortcutsCard />
      </div>
    </div>
  );
}
