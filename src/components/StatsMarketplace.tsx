import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Star, MessageCircle, ChevronRight, TrendingUp, Search, Package } from 'lucide-react';
import { useAuth } from '../App';
import { cn } from '../lib/utils';

const emptyData = [
  { name: 'Jan', sales: 0 },
  { name: 'Feb', sales: 0 },
  { name: 'Mar', sales: 0 },
  { name: 'Apr', sales: 0 },
  { name: 'Mei', sales: 0 },
];

const demoData = [
  { name: 'Jan', sales: 4000000 },
  { name: 'Feb', sales: 3000000 },
  { name: 'Mar', sales: 6500000 },
  { name: 'Apr', sales: 4500000 },
  { name: 'Mei', sales: 8000000 },
];

export const SalesStats = () => {
  const { user } = useAuth();
  const data = user?.isDemo ? demoData : emptyData;

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Statistik Penjualan</h2>
        <div className="indicator-pill">{user?.isDemo ? '↑ 12% bln ini' : 'Statistik Baru'}</div>
      </div>
      
      <div className="organic-card p-6 h-80 flex flex-col">
        <div className="accent-line"></div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(27,59,47,0.05)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '10px', fontWeight: 'bold' }} />
              <YAxis hide />
              <Tooltip 
                formatter={(value: number) => `Rp ${value.toLocaleString()}`}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px -10px rgba(27,59,47,0.2)', backgroundColor: '#1B3B2F', color: '#FDF8EE' }}
                cursor={{ fill: '#66BB6A', opacity: 0.1 }}
                itemStyle={{ color: '#FDF8EE', fontSize: '12px' }}
              />
              <Bar dataKey="sales" fill="#1B3B2F" radius={[6, 6, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="organic-card p-6">
          <div className="accent-line w-6 opacity-30"></div>
          <p className="text-primary/40 text-[10px] font-bold uppercase tracking-widest mb-1">Total Pendapatan</p>
          <p className="text-2xl font-bold text-primary">
            {user?.sales ? `Rp ${(user.sales / 1000000).toFixed(1)}M` : 'Rp 0'}
          </p>
          <p className="text-[10px] text-primary/40 flex items-center gap-1 mt-3 font-bold">
            {user?.isDemo ? <span className="text-fresh flex items-center gap-1"><TrendingUp size={10} /> +12% bln ini</span> : 'Menunggu transaksi...'}
          </p>
        </div>
        <div className="organic-card p-6">
          <div className="accent-line w-6 opacity-30"></div>
          <p className="text-primary/40 text-[10px] font-bold uppercase tracking-widest mb-1">Item Terjual</p>
          <p className="text-2xl font-bold text-primary">{user?.isDemo ? '128' : '0'}</p>
          <p className="text-[10px] text-primary/40 flex items-center gap-1 mt-3 font-bold">
            {user?.isDemo ? <span className="text-fresh flex items-center gap-1"><TrendingUp size={10} /> +5% bln ini</span> : 'Menunggu transaksi...'}
          </p>
        </div>
      </div>
    </div>
  );
};

export const Reviews = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Ulasan & Penilaian</h2>
        <div className="indicator-pill">{user?.isDemo ? '4.9 ★ Ranking Utama' : 'No Rating'}</div>
      </div>
      
      <div className={cn("flex flex-col md:flex-row items-center gap-8 organic-card p-8", !user?.isDemo && "opacity-50")}>
        <div className="text-center md:border-r border-line pr-0 md:pr-12 md:pb-0 pb-8 border-b md:border-b-0 w-full md:w-auto">
          <p className="text-6xl font-bold text-primary tracking-tighter">
            {user?.isDemo ? '4.9' : '--'}
          </p>
          <div className="flex justify-center gap-0.5 mt-2">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={12} className={cn(user?.isDemo ? "fill-fresh text-fresh" : "text-primary/10")} />
            ))}
          </div>
          <p className="text-[10px] text-primary/40 uppercase tracking-widest font-bold mt-2">
            {user?.isDemo ? '54' : '0'} Ulasan Total
          </p>
        </div>
        <div className="flex-1 w-full space-y-2">
          {[5, 4, 3, 2, 1].map(star => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-[10px] font-bold w-4 text-primary/20">{star}★</span>
              <div className="flex-1 h-1.5 bg-cream rounded-full overflow-hidden border border-line">
                <div 
                  className={cn("h-full", user?.isDemo ? "bg-fresh" : "bg-primary/5")} 
                  style={{ width: user?.isDemo ? (star === 5 ? '88%' : star === 4 ? '10%' : '2%') : '0%' }} 
                />
              </div>
              <span className="text-[10px] text-primary/10 w-6 text-right">
                {user?.isDemo ? (star === 5 ? '48' : star === 4 ? '5' : '1') : '0'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {user?.isDemo ? (
        <div className="space-y-6">
          {(user?.role === 'crop_cultivator' ? [
            { name: 'Anwar Ibrahim', rating: 5, date: '2 hari lalu', text: 'Sayur sawinya sangat segar dan manis! Terlihat sekali ditanam secara organik dengan penuh kasih sayang.' },
            { name: 'Rumah Makan Padang', rating: 5, date: '1 minggu lalu', text: 'Tomatnya kualitas juara. Tidak cepat busuk dan warnanya sangat cerah. Bakal jadi langganan tetap ini.' },
            { name: 'Ibu Rahma', rating: 5, date: '3 minggu lalu', text: 'Anak-anak suka sekali wortelnya, rasanya beda dengan yang di pasar biasa. Benar-benar sehat untuk keluarga.' }
          ] : user?.role === 'maggot_cultivator' ? [
            { name: 'Anwar Ibrahim', rating: 5, date: '2 hari lalu', text: 'Kasgot dari Mas Budi sangat jempolan! Cocok sekali buat campuran media tanam rumah saya.' },
            { name: 'Bapak Budi (Produsen)', rating: 5, date: '1 hari lalu', text: 'Kasgotnya sangat kering dan murni. Sangat membantu produksi pupuk saya jadi lebih efisien.' },
            { name: 'Bio Fertilizer Lab', rating: 5, date: '5 hari lalu', text: 'Kandungan NPK dalam kasgot ini sangat stabil. Supplier terpercaya untuk bahan baku pupuk organik.' }
          ] : [
            { name: 'Teh Siti (Petani)', rating: 5, date: '2 hari lalu', text: 'Blok e-MAGROW sangat praktis digunakan. Tanaman sayur saya jadi lebih tahan hama dan subur.' },
            { name: 'Kebun Organik Jaya', rating: 5, date: '1 minggu lalu', text: 'Pengiriman cepat. Pupuk padat ini melepaskan nutrisi perlahan, jadi tidak perlu repot sering memupuk.' },
            { name: 'Agro Garden', rating: 4, date: '2 minggu lalu', text: 'Kualitas pupuk konsisten bagus. Hasil panen buah jadi lebih berbobot dan manis.' }
          ]).map((review, i) => (
            <div key={i} className="organic-card p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-cream rounded-xl border border-line flex items-center justify-center font-bold text-primary text-xs uppercase shadow-sm">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">{review.name}</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} size={8} className={cn(s <= review.rating ? "fill-fresh text-fresh" : "text-primary/10")} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-primary/30 font-bold uppercase tracking-tighter">{review.date}</p>
              </div>
              <p className="text-sm text-primary/70 font-serif italic leading-relaxed">"{review.text}"</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6 min-h-[300px] flex flex-col items-center justify-center py-20 border-2 border-dashed border-primary/5 rounded-[40px]">
          <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mb-6">
             <MessageCircle className="w-8 h-8 text-primary/20" />
          </div>
          <h3 className="text-lg font-serif italic text-primary/40">Belum ada ulasan</h3>
          <p className="text-[10px] text-primary/30 uppercase tracking-widest font-bold">Feedback pelanggan akan muncul di sini</p>
        </div>
      )}
    </div>
  );
};

export const Marketplace = ({ type }: { type: 'crops' | 'raw' | 'needs' }) => {
  const products = type === 'crops' ? [
    { name: 'Tomat Organik', price: 'Rp 15.000/kg', seller: 'Kebun Sehat', img: '🍅' },
    { name: 'Sawi Hijau Segar', price: 'Rp 8.000/ikat', seller: 'Farm Day', img: '🥬' },
    { name: 'Cabai Rawit Merah', price: 'Rp 45.000/kg', seller: 'Petani Lokal', img: '🌶️' },
    { name: 'Wortel Organik', price: 'Rp 18.000/kg', seller: 'Green Roots', img: '🥕' },
  ] : type === 'raw' ? [
    { name: 'Kasgot Kering Murni', price: 'Rp 5.000/kg', seller: 'Maggot Hub', img: '📦' },
    { name: 'Kasgot Premium (Halus)', price: 'Rp 7.500/kg', seller: 'Bio Cycle', img: '✨' },
    { name: 'Maggot Fresh', price: 'Rp 10.000/kg', seller: 'Organic Feed', img: '🐛' },
    { name: 'Media Tanam Mix', price: 'Rp 25.000/sak', seller: 'Terra Firma', img: '🌿' },
  ] : [
    { name: 'e-MAGROW Blok Padat', price: 'Rp 35.000/kotak', seller: 'Pupuk Jaya', img: '🧊' },
    { name: 'e-MAGROW Starter Pack', price: 'Rp 95.000/3 blok', seller: 'Organic Shop', img: '📦' },
    { name: 'e-MAGROW Bulk (10kg)', price: 'Rp 280.000', seller: 'Eco Fertilizer', img: '🏗️' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">
          {type === 'crops' ? 'Hasil Panen' : type === 'raw' ? 'Bahan Baku' : 'Kebutuhan Utama'}
        </h2>
        <button className="text-primary/40 hover:text-primary transition-colors"><Search size={22} /></button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div key={i} className="organic-card p-0 overflow-hidden flex flex-col group border-line">
            <div className="aspect-[4/5] bg-cream flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-500 relative">
               <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               {p.img}
            </div>
            <div className="p-5 space-y-1">
              <p className="text-[10px] text-primary/40 font-bold uppercase tracking-widest">{p.seller}</p>
              <h3 className="font-bold text-sm truncate text-primary uppercase tracking-tight">{p.name}</h3>
              <p className="text-primary/60 font-serif italic text-lg">{p.price}</p>
              <button className="w-full mt-4 bg-primary text-cream py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-opacity-90 active:scale-95 transition-all">Hubungi Penjual</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-8 border-2 border-dashed border-primary/5 rounded-[40px] text-center">
         <p className="text-primary/30 text-xs italic">Menampilkan produk unggulan dari komunitas Pembudidaya Maggot & Tanaman.</p>
      </div>
    </div>
  );
};
