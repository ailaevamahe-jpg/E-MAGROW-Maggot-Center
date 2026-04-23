import { useState } from 'react';
import { useAuth } from '../App';
import { Package, Truck, BarChart3, Star, ShoppingCart, Boxes } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const MaggotStore = () => {
  const { user, setUser } = useAuth();
  
  // Initialize local state from global inventory if available
  // We'll treat inventory as the sum, but for demo we can split it 70/30
  const initialKasgot = user?.isDemo ? Math.floor((user.inventory || 250) * 0.7) : 0;
  const initialMaggot = user?.isDemo ? Math.ceil((user.inventory || 250) * 0.3) : 0;
  
  const [stock, setStock] = useState({ kasgot: initialKasgot, maggot: initialMaggot });

  const update = (key: 'kasgot' | 'maggot', val: number) => {
    const newStock = { ...stock, [key]: Math.max(0, val) };
    setStock(newStock);
    
    // Sync to global user state
    if (user) {
      setUser({
        ...user,
        inventory: newStock.kasgot + newStock.maggot
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Etalase Kasgot & Maggot</h2>
        <div className="indicator-pill">Status Penjualan Aktif</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="organic-card p-8 space-y-6">
           <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-2xl border border-line">📦</div>
              <h3 className="font-bold text-primary uppercase tracking-widest text-xs">Stok Kasgot (Sisa Maggot)</h3>
           </div>
           <p className="text-6xl font-bold text-primary tracking-tighter">{stock.kasgot} <span className="text-lg font-normal text-primary/40">kg</span></p>
           <div className="flex gap-2">
              <button onClick={() => update('kasgot', stock.kasgot - 5)} className="flex-1 bg-cream py-3 rounded-xl font-bold text-primary active:scale-95 transition-all">-5kg</button>
              <button onClick={() => update('kasgot', stock.kasgot + 5)} className="flex-1 bg-primary text-cream py-3 rounded-xl font-bold active:scale-95 transition-all">+5kg</button>
           </div>
        </div>
        <div className="organic-card p-8 space-y-6">
           <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-2xl border border-line">🐛</div>
              <h3 className="font-bold text-primary uppercase tracking-widest text-xs">Stok Maggot (Hidup/Kering)</h3>
           </div>
           <p className="text-6xl font-bold text-primary tracking-tighter">{stock.maggot} <span className="text-lg font-normal text-primary/40">kg</span></p>
           <div className="flex gap-2">
              <button onClick={() => update('maggot', stock.maggot - 5)} className="flex-1 bg-cream py-3 rounded-xl font-bold text-primary active:scale-95 transition-all">-5kg</button>
              <button onClick={() => update('maggot', stock.maggot + 5)} className="flex-1 bg-primary text-cream py-3 rounded-xl font-bold active:scale-95 transition-all">+5kg</button>
           </div>
        </div>
      </div>
      
      <div className="p-8 border-2 border-dashed border-primary/5 rounded-[40px] text-center">
         <p className="text-primary/30 text-[10px] font-bold uppercase tracking-widest">Harga jual Anda otomatis disesuaikan dengan pasar e-MAGROW</p>
      </div>
    </div>
  );
};
