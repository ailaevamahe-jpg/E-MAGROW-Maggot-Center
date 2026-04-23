import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../App';
import { Leaf, Calendar, ShoppingBag, TrendingUp, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const MonitoringTracking = () => {
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCrop, setNewCrop] = useState({ name: '', icon: '🌿' });
  
  const demoCrops = [
    { id: 1, name: 'Tomat Cherry', status: 'Fase Pembuahan', use: '2 Blok E-MAGROW', nextFee: '25 April', progress: 85, icon: '🍅' },
    { id: 2, name: 'Sawi Hijau', status: 'Fase Vegetatif', use: '1 Blok E-MAGROW', nextFee: '28 April', progress: 45, icon: '🥬' },
  ];

  const [crops, setCrops] = useState(user?.isDemo ? demoCrops : []);

  const handleAddCrop = (e: React.FormEvent) => {
    e.preventDefault();
    const crop = {
      id: Date.now(),
      name: newCrop.name,
      status: 'Baru Ditanam',
      use: '1 Blok E-MAGROW',
      nextFee: '7 Hari Lagi',
      progress: 5,
      icon: newCrop.icon
    };
    setCrops([...crops, crop]);
    setShowAddForm(false);
    setNewCrop({ name: '', icon: '🌿' });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Pemantauan & Pelacakan</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          className="indicator-pill hover:bg-fresh hover:text-primary transition-colors cursor-pointer"
        >
          + Tambah Tanaman
        </button>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="organic-card p-8 bg-fresh/10 border-fresh/20"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Daftarkan Tanaman Baru</h3>
            <form onSubmit={handleAddCrop} className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-2">Nama Tanaman</label>
                  <input 
                    type="text" 
                    value={newCrop.name}
                    onChange={(e) => setNewCrop({...newCrop, name: e.target.value})}
                    placeholder="Contoh: Cabai Rawit"
                    className="w-full bg-white rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-fresh/30 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-2">Ikon</label>
                  <select 
                    value={newCrop.icon}
                    onChange={(e) => setNewCrop({...newCrop, icon: e.target.value})}
                    className="w-full bg-white rounded-xl px-4 py-3 text-sm border-none outline-none"
                  >
                    <option>🌿</option><option>🍅</option><option>🥬</option><option>🌶️</option><option>🥕</option><option>🥒</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-primary text-cream py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest">Simpan Tanaman</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="px-6 py-3 border border-primary/10 rounded-xl text-[10px] font-bold uppercase tracking-widest">Batal</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-primary text-cream p-8 rounded-[40px] relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-[3px] mb-2 opacity-60">Panduan Budidaya</p>
          <h3 className="text-xl font-serif italic mb-4">Cara Pakai E-MAGROW</h3>
          <div className="space-y-3">
             {[
               'Letakkan blok padat e-MAGROW di atas tanah dekat akar.',
               'Siram dengan air secukupnya agar pupuk meresap perlahan.',
               'Ulangi pemupukan setiap 14 hari atau saat blok habis.'
             ].map((tip, i) => (
               <div key={i} className="flex gap-3 items-center text-xs opacity-90">
                  <div className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center font-bold">{i+1}</div>
                  <p>{tip}</p>
               </div>
             ))}
          </div>
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-fresh opacity-20 rounded-full blur-3xl"></div>
      </div>

      <div className="space-y-6">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-primary/40 px-2">Grafik Pertumbuhan & Jadwal</h4>
        {crops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {crops.map((crop) => (
              <div key={crop.id} className="organic-card p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-cream rounded-[24px] flex items-center justify-center text-3xl border border-line">
                      {crop.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-primary">{crop.name}</h3>
                      <p className="text-[9px] text-fresh font-bold uppercase tracking-widest">Pupuk: {crop.use}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-cream/30 rounded-2xl border border-line flex justify-between items-center">
                   <div>
                      <p className="text-[9px] text-primary/30 uppercase font-bold tracking-widest">Jadwal Pupuk Selanjutnya</p>
                      <p className="font-bold text-primary">{crop.nextFee}</p>
                   </div>
                   <Calendar size={18} className="text-primary/20" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] font-bold uppercase text-primary/40 tracking-widest">
                    <span>Progres: {crop.status}</span>
                    <span>{crop.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-cream rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${crop.progress}%` }} className="h-full bg-fresh" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="min-h-[200px] border-2 border-dashed border-primary/5 rounded-[40px] flex flex-col items-center justify-center p-10 text-center">
            <p className="text-xs text-primary/30 italic">Tambahkan tanaman pertama Anda untuk mulai pelacakan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const HarvestStore = () => {
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', price: '', stock: '', img: '🍅' });
  const [crops, setCrops] = useState([
    { name: 'Tomat Organik', price: 'Rp 15.000', stock: '25kg', img: '🍅' },
    { name: 'Sawi Hijau', price: 'Rp 8.000', stock: '12ikat', img: '🥬' },
  ]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    setCrops([...crops, newItem]);
    setShowAddForm(false);
    setNewItem({ name: '', price: '', stock: '', img: '🍅' });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Toko Hasil Panen</h2>
        <div className="indicator-pill">Buka Etalase</div>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="organic-card p-8 bg-fresh/5 border-fresh/10"
          >
            <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <ShoppingBag size={20} className="text-fresh" />
              Tambah Produk Panen
            </h3>
            <form onSubmit={handleAddItem} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-2 font-sans">Nama Produk</label>
                  <input 
                    type="text" 
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    placeholder="Contoh: Cabai Hidroponik"
                    className="w-full bg-white rounded-2xl px-5 py-4 text-sm border-none shadow-sm focus:ring-2 focus:ring-primary/10 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-2 font-sans">Harga (Rp)</label>
                  <input 
                    type="text" 
                    value={newItem.price}
                    onChange={(e) => setNewItem({...newItem, price: `Rp ${e.target.value}`})}
                    placeholder="15.000"
                    className="w-full bg-white rounded-2xl px-5 py-4 text-sm border-none shadow-sm focus:ring-2 focus:ring-primary/10 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-2 font-sans">Stok</label>
                  <input 
                    type="text" 
                    value={newItem.stock}
                    onChange={(e) => setNewItem({...newItem, stock: e.target.value})}
                    placeholder="50kg"
                    className="w-full bg-white rounded-2xl px-5 py-4 text-sm border-none shadow-sm focus:ring-2 focus:ring-primary/10 outline-none"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <button type="submit" className="flex-1 bg-primary text-cream py-4 rounded-2xl font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">Posting di Toko</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="px-8 py-4 border border-primary/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-primary/40">Batal</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        {crops.map((c, i) => (
          <motion.div 
            layout
            key={i} 
            className="organic-card p-6 text-center space-y-3 relative overflow-hidden group border-line"
          >
             <div className="absolute top-2 right-2 text-[8px] bg-fresh/10 text-fresh px-2 py-0.5 rounded font-bold uppercase tracking-tighter">READY</div>
             <div className="text-4xl group-hover:scale-110 transition-transform duration-500 drop-shadow-sm">{c.img}</div>
             <div>
                <h4 className="font-bold text-sm text-primary tracking-tight">{c.name}</h4>
                <p className="text-xs text-primary/40 font-bold font-serif italic">{c.price}</p>
             </div>
             <p className="text-[9px] text-primary/20 font-bold uppercase tracking-widest opacity-50">Stok: {c.stock}</p>
             <button className="w-full py-2 bg-cream border border-primary/5 rounded-lg text-[8px] font-bold uppercase tracking-widest text-primary/40 hover:bg-white hover:border-primary/20 transition-all">Edit Produk</button>
          </motion.div>
        ))}
        <button 
          onClick={() => setShowAddForm(true)}
          className="border-2 border-dashed border-primary/5 rounded-[32px] flex flex-col items-center justify-center p-6 hover:bg-white/50 hover:border-fresh/30 transition-all group"
        >
           <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform bg-white shadow-sm border border-line">
              <Leaf className="w-6 h-6 text-fresh" />
           </div>
           <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30">Tambah Item Baru</p>
        </button>
      </div>
    </div>
  );
};
