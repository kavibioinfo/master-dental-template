"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone, CalendarCheck, Star, Clock, ShieldCheck, 
  Smile, MapPin, Mail, ChevronRight, Activity, Award, Heart
} from "lucide-react";

// ==========================================
// CENTRAL CONFIG: फक्त इथे बदला, पूर्ण ब्रँड बदलेल!
// ==========================================
const DENTAL_CONFIG = {
  businessName: "AYUSHNEXA DENTAL",
  tagline: "Experience Next-Gen Digital Dentistry & Luxury Care",
  phone: "+91 9876543210",
  email: "care@ayushnexadental.com",
  address: "VIP Towers, Near Signal, Latur, Maharashtra 413512",
  whatsappMessage: "Hello AyushNexa Dental! I want to book an VIP consultation slots with the specialist.",
  services: [
    { title: "Laser Implants", desc: "Computer-guided, suture-less permanent tooth replacement.", icon: <Activity className="h-6 w-6 text-cyan-400" /> },
    { title: "Hollywood Smile", desc: "Premium porcelain veneers & digital smile designing.", icon: <Smile className="h-6 w-6 text-emerald-400" /> },
    { title: "3D Teeth Whitening", desc: "Laser-activated instant whitening with long lasting glaze.", icon: <Star className="h-6 w-6 text-amber-400" /> },
    { title: "Micro-Endodontics", desc: "Painless root canal treatment under dental microscopes.", icon: <ShieldCheck className="h-6 w-6 text-purple-400" /> },
  ]
};

export default function LuxuryDental() {
  const [submitted, setSubmitted] = useState(false);

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(DENTAL_CONFIG.whatsappMessage);
    window.open(`https://wa.me/${DENTAL_CONFIG.phone.replace(/[^0-9]/g, "")}?text=${encoded}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 uppercase">
            <Activity className="h-7 w-7 text-cyan-400 animate-pulse" />
            {DENTAL_CONFIG.businessName}
          </div>
          <button onClick={handleWhatsApp} className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/20 hover:scale-105">
            VIP Booking
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/40 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
              ⚡ Ultra-Modern Dental Studio
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mt-6 mb-6 uppercase leading-tight">
              {DENTAL_CONFIG.tagline}
            </h1>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-xl">
              Step into the future of healthcare. We combine robotic dental tech with 7-star luxury hospitality for flawless results.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleWhatsApp} className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 px-8 py-4 rounded-xl font-black text-base transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 hover:scale-105">
                Book Consultation <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[400px] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl shadow-cyan-500/5">
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200" alt="Dental Tech" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-cyan-400 font-extrabold uppercase tracking-widest text-sm">Our Elite Specialities</span>
            <h2 className="text-3xl md:text-5xl font-black mt-4 text-white uppercase tracking-tight">Revolutionizing Patient Care</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DENTAL_CONFIG.services.map((srv, idx) => (
              <motion.div key={idx} whileHover={{ y: -8 }} className="p-8 bg-gradient-to-b from-slate-900/60 to-slate-900/20 border border-slate-800 rounded-2xl hover:border-cyan-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {srv.icon}
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-3">{srv.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Matrix */}
      <section className="py-20 bg-slate-900/30 border-t border-slate-900">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 bg-slate-900/50 p-8 md:p-12 border border-slate-800 rounded-3xl items-center">
          <div>
            <h2 className="text-3xl font-black uppercase text-white tracking-tight mb-4">Elite Concierge Desk</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">Skip the waiting queue. Submit your quick request, and our clinical coordinator will call you back within 15 minutes.</p>
            <div className="space-y-4 text-sm font-medium text-slate-300">
              <div className="flex gap-3 items-center"><Phone className="h-4 w-4 text-cyan-400" /> <span>{DENTAL_CONFIG.phone}</span></div>
              <div className="flex gap-3 items-center"><Mail className="h-4 w-4 text-cyan-400" /> <span>{DENTAL_CONFIG.email}</span></div>
              <div className="flex gap-3 items-center"><MapPin className="h-4 w-4 text-cyan-400" /> <span>{DENTAL_CONFIG.address}</span></div>
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
            {submitted ? (
              <p className="text-cyan-400 font-bold text-center py-12">Connecting you to our VIP Desk via WhatsApp...</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); setTimeout(handleWhatsApp, 1000); }} className="space-y-4">
                <input type="text" placeholder="Patient Name" required className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-cyan-500 outline-none text-slate-100" />
                <input type="text" placeholder="Contact Number" required className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-cyan-500 outline-none text-slate-100" />
                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-950 font-black py-3.5 rounded-xl text-sm transition-all shadow-md shadow-cyan-500/10">Request Callback</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-600 font-medium">
        © 2026 {DENTAL_CONFIG.businessName}. Designed by AyushNexa AI Studio.
      </footer>

    </div>
  );
}