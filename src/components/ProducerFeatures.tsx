import { useAuth } from '../App';
import { ShoppingCart, User, Package, Check, Clock, Search } from 'lucide-react';
import { cn } from '../lib/utils';

export const StockManagement = () => {
  const { user, setUser } = useAuth();
  const stock = user?.inventory || 0;

  const updateStock = (newVal: number) => {
    if (user) {
      setUser({ ...user, inventory: Math.max(0, newVal) });
    }
  };
  
  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Manajemen Stok</h2>
        <div className="indicator-pill">Status: {stock > 0 ? 'Tersedia' : 'Kosong'}</div>
      </div>
      
      <div className="organic-card text-center py-12 space-y-6 relative overflow-hidden">
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-fresh opacity-5 rounded-full blur-3xl"></div>
        <div className="accent-line mx-auto"></div>
        <div>
          <p className="text-primary/40 text-[10px] font-bold uppercase tracking-[3px] mb-2">Inventori e-MAGROW Saat Ini</p>
          <p className="text-7xl font-bold text-primary tracking-tighter">{stock}</p>
          <p className="text-primary/60 font-serif italic text-lg mt-2">Kotak Tersedia</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        <button 
          onClick={() => updateStock(stock - 1)}
          className="bg-cream border border-primary/20 py-4 rounded-xl font-bold text-primary active:scale-95 transition-all text-xs uppercase tracking-widest hover:bg-white"
        >
          Kurangi (-1)
        </button>
        <button 
          onClick={() => updateStock(stock + 1)}
          className="bg-primary text-cream py-4 rounded-xl font-bold active:scale-95 transition-all text-xs uppercase tracking-widest hover:bg-opacity-90"
        >
          Tambah (+1)
        </button>
      </div>

      <div className="space-y-6 pt-10">
        <h3 className="font-bold uppercase tracking-[2px] text-xs text-primary/40">Catatan Aktivitas</h3>
        <div className="py-12 border-2 border-dashed border-primary/5 rounded-[32px] flex flex-col items-center justify-center text-center">
            <Package className="w-12 h-12 text-primary/10 mb-4" />
            <p className="text-primary/30 text-[10px] font-bold uppercase tracking-widest italic">Aktivitas stok akan tercatat otomatis saat Anda melakukan pembaruan</p>
        </div>
      </div>
    </div>
  );
};

export const IncomingOrders = () => {
  const { user } = useAuth();
  
  const demoOrders = [
    { id: 'ORD-122', customer: 'Tani Jaya Mandiri', amount: '50 Box', status: 'diproses', date: '10 menit lalu', loc: 'Bandung' },
    { id: 'ORD-121', customer: 'Siti Aminah', amount: '12 Box', status: 'menunggu', date: '1 jam lalu', loc: 'Sleman' },
    { id: 'ORD-120', customer: 'Green Valley Farm', amount: '100 Box', status: 'dikirim', date: '3 jam lalu', loc: 'Malang' },
    { id: 'ORD-119', customer: 'Bpk. Surya Wijaya', amount: '5 Box', status: 'menunggu', date: 'Kemarin', loc: 'Sleman' },
  ];

  const orders = user?.isDemo ? demoOrders : [];

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-serif italic text-primary">Pesanan Masuk</h2>
        <div className="indicator-pill">{orders.length.toString().padStart(2, '0')} Antrean</div>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
        {['🔍 Semua', '⏳ Menunggu', '⚙️ Diproses', '🚚 Dikirim'].map((tab, i) => (
          <button 
            key={tab} 
            className={cn(
              "px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all",
              i === 0 ? "bg-primary text-cream shadow-xl" : "bg-white border border-primary/10 text-primary/40 hover:text-primary"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="organic-card p-0 overflow-hidden flex flex-col gap-0 border-line">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-primary border border-line">
                      <User className="w-6 h-6 opacity-30" />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-primary">{order.customer}</p>
                      <p className="text-[10px] text-primary/30 font-bold uppercase tracking-widest">{order.loc} • ID: {order.id}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[9px] uppercase tracking-[2px] font-bold px-3 py-1 rounded-lg",
                    order.status === 'diproses' ? "bg-fresh/10 text-fresh" : 
                    order.status === 'menunggu' ? "bg-primary/5 text-primary/40" : "bg-primary text-cream"
                  )}>
                    {order.status}
                  </span>
                </div>
                
                <div className="flex justify-between items-center bg-cream/30 p-4 rounded-xl border border-line text-sm">
                  <span className="text-primary/40 font-bold uppercase tracking-widest text-[10px]">Volume Pesanan</span>
                  <span className="font-serif italic font-bold text-lg">{order.amount}</span>
                </div>
              </div>

              <div className="flex bg-cream/20 p-2 gap-2 border-t border-line">
                <button className="flex-1 text-[10px] font-bold uppercase tracking-widest border border-primary/10 py-3 rounded-xl hover:bg-white transition-colors">Detail</button>
                <button className="flex-1 text-[10px] font-bold uppercase tracking-widest bg-primary text-cream py-3 rounded-xl hover:bg-opacity-90 transition-colors">Kirim</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6 min-h-[400px] flex flex-col items-center justify-center py-20 border-2 border-dashed border-primary/5 rounded-[40px]">
          <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mb-6">
             <ShoppingCart className="w-10 h-10 text-primary/20" />
          </div>
          <h3 className="text-xl font-serif italic text-primary/60 mb-2">Belum ada pesanan masuk</h3>
          <p className="text-center text-primary/30 max-w-xs text-xs leading-relaxed">
            Semua pesanan baru dari pelanggan akan muncul di sini. Pastikan produk Anda tersedia di marketplace.
          </p>
        </div>
      )}
    </div>
  );
};
