/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>('en');

  return (
    <div className="min-h-screen bg-[#022c22] text-[#f3f4f6] font-sans">
      <header className="text-center py-4 bg-gradient-to-r from-emerald-900 to-emerald-950 border-b border-gold">
        <p className="text-sm text-gold tracking-widest font-light">
          {lang === 'en' ? 'Bismillah ir-Rahman ir-Rahim' : 'بسم اللہ الرحمن الرحیم'}
        </p>
        <h1 className="text-3xl font-bold text-white uppercase tracking-wider my-1">
          {lang === 'en' ? 'Jamia Naqshbandia Barvi Rizvia' : 'جامعہ نقشبندیہ باروی رضویہ'}
        </h1>
        <p className="text-xs text-gold opacity-80 uppercase tracking-widest">
          {lang === 'en' ? 'Chak No. 109 GB Bajajanwala Jaranwala Faisalabad' : 'چک نمبر 109 گ ب بجاجانوالہ جڑانوالہ فیصل آباد'}
        </p>
        <button 
          onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
          className="mt-2 text-[10px] px-3 py-1 border border-gold text-gold rounded-full hover:bg-gold hover:text-emerald-950 transition"
        >
          {lang === 'en' ? 'اردو / EN' : 'EN / اردو'}
        </button>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="p-8 border border-white/10 bg-white/5 rounded-2xl backdrop-blur-sm shadow-xl">
          <h2 className="text-xl font-semibold mb-6 text-emerald-300 border-b border-white/10 pb-4">
            {lang === 'en' ? 'Select Portal' : 'پورٹل منتخب کریں'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <button className="px-6 py-4 bg-gold text-emerald-950 font-bold rounded-lg hover:opacity-90 transition">
               {lang === 'en' ? 'Student Login' : 'طالب علم لاگ ان'}
             </button>
             <button className="px-6 py-4 bg-white text-emerald-950 font-bold rounded-lg hover:opacity-90 transition">
               {lang === 'en' ? 'Admin Login' : 'ایڈمن لاگ ان'}
             </button>
          </div>
        </div>
      </main>
    </div>
  );
}


