import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#070b14] text-slate-100 selection:bg-emerald-500 selection:text-white w-full">
      {/* Ambient background glows */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-10 right-10 w-[500px] h-[300px] bg-lime-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center w-full">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}
