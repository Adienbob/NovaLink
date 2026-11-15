// app/[locale]/(dashboards)/staff/layout.tsx
import StaffSidebar from '@/components/navigation/staff-sidebar';
import React, { ReactNode } from 'react';

interface StaffDashboardLayoutProps {
   children: ReactNode;
}

export default async function StaffDashboardLayout({ children }: StaffDashboardLayoutProps) {
   // You can fetch or pass real operational stats here (e.g., from Supabase)
   const operationsData = {
      pendingReturns: 3,
      pendingDeliveries: 12,
      inventory: { 
         outOfStockCount: 3, // Triggers the quantity alert badge in the sidebar
         lowStockCount: 5 
      }
   };

   return (
      <div className="flex min-h-screen bg-slate-100">
         {/* Sticky Sidebar */}
         <StaffSidebar
         operations={operationsData}
         className="sticky top-[var(--header-h)] hidden h-[calc(100dvh-var(--header-h))] shrink-0 md:flex"
         />

         {/* Main content: no overflow, the page itself scrolls */}
         <main className="min-w-0 flex-1 p-6 lg:p-8">
         {children}
         </main>
      </div>
   );
}