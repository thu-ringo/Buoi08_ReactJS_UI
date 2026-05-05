import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-gray-50 font-manrope text-neutral-900 overflow-x-hidden">
       <Header />
       <main className="flex-1 w-full max-w-[1280px] mx-auto transition-all duration-300">
          <Outlet />
       </main>
       <Footer />
    </div>
  );
}
