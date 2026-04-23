import { useState, createContext, useContext, useEffect, type ReactNode, type FormEvent } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Home, Package, ShoppingCart, BarChart3, Star, 
  Leaf, Boxes, User, LogOut, ChevronRight, ArrowLeft,
  Search, Bell, Settings, TrendingUp
} from 'lucide-react';
import { cn } from './lib/utils';
import { StockManagement, IncomingOrders } from './components/ProducerFeatures';
import { SalesStats, Reviews, Marketplace } from './components/StatsMarketplace';
import { MonitoringTracking, HarvestStore } from './components/FarmerFeatures';
import { MaggotStore } from './components/MaggotFeatures';

// --- Types ---
type Role = 'producer' | 'crop_cultivator' | 'maggot_cultivator' | null;

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessName?: string;
  inventory: number;
  sales: number;
  ordersCount: number;
  isDemo?: boolean;
}

// --- Context ---
interface AuthContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-cream flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-5xl font-bold text-primary tracking-tighter"
        >
          E-MAGROW
        </motion.h1>
        <div className="h-1 bg-primary w-16 mt-6 rounded-full" />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
          className="text-primary mt-8 font-bold uppercase tracking-[6px] text-[10px]"
        >
          Organic Ecosystem
        </motion.p>
      </motion.div>
    </div>
  );
};

const AuthLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-cream px-6 py-12 flex flex-col items-center">
    <div className="w-full max-w-md">
      <div className="flex items-center gap-3 mb-12">
        <span className="text-3xl font-bold text-primary tracking-tighter">E-MAGROW</span>
      </div>
      {children}
    </div>
  </div>
);

const Login = () => {
  const [activeTab, setActiveTab] = useState<'new' | 'existing'>('new');
  const [typedName, setTypedName] = useState('');
  const [typedEmail, setTypedEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleNewUser = (e: FormEvent) => {
    e.preventDefault();
    setUser({ 
      id: '1', 
      name: typedName || 'User', 
      email: typedEmail || 'user@example.com', 
      role: null, 
      inventory: 0,
      sales: 0,
      ordersCount: 0
    });
    navigate('/role-selection');
  };

  const handleExistingUser = (e: FormEvent) => {
    e.preventDefault();
    // Jika menggunakan email demo, isi dengan data established
    if (typedEmail.toLowerCase() === 'budi@emagrow.com') {
      setUser({
        id: 'demo-producer',
        name: 'Bapak Budi',
        email: 'budi@emagrow.com',
        role: 'producer',
        businessName: 'Pupuk Jaya Organik',
        inventory: 145,
        sales: 12500000,
        ordersCount: 12,
        isDemo: true
      });
    } else if (typedEmail.toLowerCase() === 'siti@emagrow.com') {
      setUser({
        id: 'demo-farmer',
        name: 'Teh Siti',
        email: 'siti@emagrow.com',
        role: 'crop_cultivator',
        businessName: 'Kebun Siti Segar',
        inventory: 15,
        sales: 4200000,
        ordersCount: 5,
        isDemo: true
      });
    } else if (typedEmail.toLowerCase() === 'maggot@emagrow.com') {
      setUser({
        id: 'demo-maggot',
        name: 'Mas Budi Maggot',
        email: 'maggot@emagrow.com',
        role: 'maggot_cultivator',
        businessName: 'Maggot Jaya Lestari',
        inventory: 250,
        sales: 8900000,
        ordersCount: 8,
        isDemo: true
      });
    } else {
      setUser({ 
        id: 'existing-1', 
        name: typedEmail.split('@')[0], 
        email: typedEmail, 
        role: 'producer', 
        businessName: 'Kebun Organik Kita',
        inventory: 20,
        sales: 500000,
        ordersCount: 2
      });
    }
    navigate('/');
  };

  return (
    <AuthLayout>
      <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-primary/5">
        <div className="flex bg-cream p-1.5 rounded-2xl mb-8">
          <button 
            onClick={() => setActiveTab('new')}
            className={cn(
              "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all",
              activeTab === 'new' ? "bg-primary text-cream shadow-lg" : "text-primary/40 hover:text-primary"
            )}
          >
            Mulai Baru
          </button>
          <button 
            onClick={() => setActiveTab('existing')}
            className={cn(
              "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all",
              activeTab === 'existing' ? "bg-primary text-cream shadow-lg" : "text-primary/40 hover:text-primary"
            )}
          >
            Masuk
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'new' ? (
            <motion.div
              key="new-form"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-2">Buat Akun</h2>
              <p className="text-primary/60 mb-8 font-serif italic text-xs">Ayo bangun ekosistem organik Anda.</p>
              <form onSubmit={handleNewUser} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/30 ml-1">Nama Lengkap</label>
                  <input 
                    type="text" 
                    value={typedName}
                    onChange={(e) => setTypedName(e.target.value)}
                    className="organic-input"
                    placeholder="Masukkan nama"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/30 ml-1">Email</label>
                  <input 
                    type="email" 
                    value={typedEmail}
                    onChange={(e) => setTypedEmail(e.target.value)}
                    className="organic-input"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                <button type="submit" className="organic-btn w-full mt-4 py-4">Daftar & Pilih Peran</button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="existing-form"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-2">Selamat Datang Kembali</h2>
              <p className="text-primary/60 mb-8 font-serif italic text-xs">Senang melihat Anda kembali di e-MAGROW.</p>
              <form onSubmit={handleExistingUser} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/30 ml-1">Email Anda</label>
                  <input 
                    type="email" 
                    value={typedEmail}
                    onChange={(e) => setTypedEmail(e.target.value)}
                    className="organic-input"
                    placeholder="budi@emagrow.com"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/30 ml-1">Kata Sandi</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="organic-input"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button type="submit" className="organic-btn w-full mt-4 py-4">Masuk ke Dashboard</button>
              </form>
              <div className="mt-6 p-4 bg-fresh/5 rounded-2xl border border-fresh/10">
                 <p className="text-[10px] text-fresh font-bold uppercase tracking-widest text-center">Petunjuk Demo</p>
                 <div className="mt-2 space-y-1">
                   <p className="text-[9px] text-primary/40 text-center leading-relaxed">
                     <span className="text-primary font-bold">budi@emagrow.com</span> (Produsen)
                   </p>
                   <p className="text-[9px] text-primary/40 text-center leading-relaxed">
                     <span className="text-primary font-bold">siti@emagrow.com</span> (Petani)
                   </p>
                   <p className="text-[9px] text-primary/40 text-center leading-relaxed">
                     <span className="text-primary font-bold">maggot@emagrow.com</span> (Maggot)
                   </p>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
};

const RoleSelection = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const roles = [
    { 
      id: 'producer', 
      title: 'Produsen Pupuk', 
      desc: 'Mengolah Kasgot menjadi e-MAGROW',
      icon: <Boxes className="w-6 h-6" />
    },
    { 
      id: 'crop_cultivator', 
      title: 'Pembudidaya Tanaman', 
      desc: 'Petani yang membutuhkan pupuk organik',
      icon: <Leaf className="w-6 h-6" />
    },
    { 
      id: 'maggot_cultivator', 
      title: 'Pembudidaya Maggot', 
      desc: 'Pemasok Kasgot untuk pupuk',
      icon: <Boxes className="w-6 h-6" />
    }
  ];

  const handleRoleSelect = (roleId: string) => {
    if (user) {
      setUser({ ...user, role: roleId as Role });
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-cream px-6 py-12">
      <h2 className="text-4xl font-bold text-primary mb-2 text-center">Pilih Peran</h2>
      <p className="text-primary/60 mb-12 text-center font-serif italic">Sesuaikan fitur aplikasi dengan kebutuhan Anda</p>
      
      <div className="grid gap-4 max-w-md mx-auto">
        {roles.map((r) => (
          <button
            key={r.id}
            onClick={() => handleRoleSelect(r.id)}
            className="organic-card flex items-center gap-4 text-left hover:border-primary/20 hover:bg-white/80 transition-all group"
          >
            <div className="w-12 h-12 bg-cream rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream transition-colors">
              {r.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-primary">{r.title}</h3>
              <p className="text-sm text-primary/60">{r.desc}</p>
            </div>
            <ChevronRight className="text-primary/20 group-hover:text-primary transition-colors" />
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={() => setUser(null)}
          className="flex items-center gap-2 text-primary/40 hover:text-primary font-bold uppercase text-[10px] tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Login / Ganti Akun</span>
        </button>
      </div>
    </div>
  );
};

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [capacity, setCapacity] = useState(100);
  const [tempBusinessName, setTempBusinessName] = useState('');
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const nextStep = () => {
    if (step === 1 && tempBusinessName && user) {
      setUser({ ...user, businessName: tempBusinessName });
    }
    setStep(prev => prev + 1);
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 text-center text-cream">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="w-24 h-24 bg-fresh rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(102,187,106,0.4)]"
        >
          <Leaf className="w-12 h-12 text-primary" />
        </motion.div>
        <h2 className="text-4xl font-bold mb-4 tracking-tighter">SIAP MULAI!</h2>
        <p className="text-cream/60 max-w-xs mb-10 font-serif italic leading-relaxed">
          Semua persiapan telah selesai. Mari kita bangun masa depan organik bersama E-MAGROW.
        </p>
        <button onClick={() => navigate('/')} className="bg-fresh text-primary px-12 py-4 rounded-xl font-bold uppercase tracking-widest active:scale-95 transition-all text-xs">
          Masuk ke Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream px-6 py-12 flex flex-col items-center">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-12">
          <div className="flex gap-1.5 font-bold text-primary italic text-2xl tracking-tighter">
            E-MAGROW
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Langkah {step} dari 2</div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="accent-line w-12"></div>
              <h2 className="text-3xl font-bold text-primary">Mari kenali bisnis Anda.</h2>
              <p className="text-primary/60 font-serif italic">Tentukan identitas untuk profil ekosistem Anda.</p>
              
              <div className="space-y-4 pt-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-2">Nama Usaha / Kebun</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Tani Makmur Sejahtera" 
                    value={tempBusinessName}
                    onChange={(e) => setTempBusinessName(e.target.value)}
                    className="w-full bg-white border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/20" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-2">Lokasi Utama</label>
                  <input type="text" placeholder="Contoh: Sleman, Yogyakarta" className="w-full bg-white border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/20" />
                </div>
              </div>
              <button onClick={nextStep} className="organic-btn w-full mt-6">Lanjutkan</button>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="accent-line w-12"></div>
              <h2 className="text-3xl font-bold text-primary">Tentukan Target Awal.</h2>
              <p className="text-primary/60 font-serif italic">Berapa besar ekosistem yang ingin Anda kelola bulan ini?</p>
              
              <div className="space-y-4 pt-4">
                <div className="organic-card p-6 border-primary/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-4">Estimasi Kapasitas {user?.role === 'producer' ? 'Produksi' : 'Kebutuhan'}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-primary">{capacity}</span>
                    <span className="font-serif italic text-primary/60 text-xl">Kotak / Bln</span>
                  </div>
                  <input 
                    type="range" 
                    min="10"
                    max="1000"
                    step="10"
                    value={capacity}
                    onChange={(e) => setCapacity(parseInt(e.target.value))}
                    className="w-full mt-6 accent-primary" 
                  />
                </div>
              </div>
              <button onClick={nextStep} className="organic-btn w-full mt-6">Selesaikan Setup</button>
              <button onClick={() => setStep(1)} className="w-full text-[10px] uppercase font-bold tracking-widest text-primary/40 py-2">Kembali</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const MainLayout = ({ children }: { children: ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, setUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isRole = (role: string) => user?.role === role;

  const menuItems = [
    { label: 'Beranda', icon: <Home className="w-4 h-4" />, i: '🏠', path: '/', show: true },
    
    // Role 1: PRODUSEN PUPUK
    { label: 'Manajemen Stok E-MAGROW', icon: <Package className="w-4 h-4" />, i: '📦', path: '/stock', show: isRole('producer') },
    { label: 'Pesanan Masuk', icon: <ShoppingCart className="w-4 h-4" />, i: '🛒', path: '/orders', show: isRole('producer') },
    
    // Role 2: PEMBUDIDAYA MAGGOT
    { label: 'Etalase Kasgot & Maggot', icon: <Boxes className="w-4 h-4" />, i: '🐛', path: '/maggot-store', show: isRole('maggot_cultivator') },
    { label: 'Pesanan Masuk', icon: <ShoppingCart className="w-4 h-4" />, i: '🛒', path: '/maggot-orders', show: isRole('maggot_cultivator') },
    
    // Role 3: PEMBUDIDAYA TANAMAN
    { label: 'Pemantauan & Pelacakan', icon: <Leaf className="w-4 h-4" />, i: '🌿', path: '/crops', show: isRole('crop_cultivator') },
    { label: 'Marketplace Kebutuhan', icon: <ShoppingCart className="w-4 h-4" />, i: '🌾', path: '/marketplace-needs', show: isRole('crop_cultivator') },
    { label: 'Toko Hasil Panen', icon: <TrendingUp className="w-4 h-4" />, i: '🏪', path: '/farmer-store', show: isRole('crop_cultivator') },
    { label: 'Manajemen Stok Panen', icon: <Package className="w-4 h-4" />, i: '🥕', path: '/harvest-stock', show: isRole('crop_cultivator') },
    { label: 'Pesanan Masuk & Statistik', icon: <ShoppingCart className="w-4 h-4" />, i: '📈', path: '/farmer-orders', show: isRole('crop_cultivator') },
    
    // SHARED GLOBALLY (Conditional Logic Internal)
    { label: 'Statistik Penjualan', icon: <BarChart3 className="w-4 h-4" />, i: '📊', path: '/stats', show: isRole('producer') || isRole('maggot_cultivator') },
    { label: 'Ulasan & Penilaian', icon: <Star className="w-4 h-4" />, i: '⭐', path: '/reviews', show: true },
    
    // MARKETPLACES
    { label: 'Marketplace Hasil Panen', icon: <Leaf className="w-4 h-4" />, i: '🥦', path: '/marketplace-crops', show: isRole('producer') || isRole('maggot_cultivator') },
    { label: 'Marketplace Bahan Baku', icon: <Boxes className="w-4 h-4" />, i: '🍂', path: '/marketplace-raw', show: isRole('producer') },
  ];

  return (
    <div className="min-h-screen bg-cream flex overflow-hidden">
      {/* Desktop Sidebar (visible on md+) */}
      <aside className="hidden md:flex w-72 bg-primary text-cream h-screen sticky top-0 flex-col py-10 px-6 shrink-0">
        <div className="mb-12 px-4">
          <div className="flex items-center gap-3">
            <span className="text-cream text-2xl font-bold tracking-tighter uppercase">E-MAGROW</span>
          </div>
          <div className="mt-2 text-fresh text-[10px] uppercase tracking-[2px] font-bold">
            {user?.role?.replace('_', ' ')}
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.filter(i => i.show).map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm",
                location.pathname === item.path ? "nav-item-active" : "nav-item-hover"
              )}
            >
              <span className="opacity-70">{item.i}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-fresh/10 flex items-center justify-center text-fresh font-bold text-xs uppercase">
              {user?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{user?.name}</div>
              <div className="text-white/40 text-[9px] truncate">ID: EM-{user?.id?.slice(0,4)}</div>
            </div>
          </div>
          <button 
            onClick={() => setUser(null)} 
            className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] uppercase font-bold text-fresh transition-all group"
          >
            <LogOut className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Mobile Header Bar */}
        <header className="md:hidden bg-primary text-cream px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-lg shrink-0">
          <button onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter uppercase">E-MAGROW</span>
          </div>
          <div className="flex items-center gap-3">
             <button 
               onClick={() => setUser(null)}
               className="flex items-center gap-1.5 px-3 py-1.5 bg-fresh/10 text-fresh rounded-lg text-[10px] font-bold uppercase tracking-widest border border-fresh/20"
             >
               <LogOut size={12} />
               <span>Keluar</span>
             </button>
             <div className="w-8 h-8 rounded-full bg-fresh/20 flex items-center justify-center text-fresh border border-fresh/30">
               <User className="w-4 h-4" />
             </div>
          </div>
        </header>

        {/* Desktop Header Content Bar */}
        <header className="hidden md:flex h-20 items-center justify-between px-10 border-b border-primary/5 bg-white/30 backdrop-blur-sm sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-4 text-primary font-semibold">
            <div className="w-5 h-0.5 bg-primary"></div>
            <span className="font-serif italic text-lg">Dashboard Ringkasan</span>
          </div>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center text-[10px] hover:bg-white transition-colors">🔔</button>
            <button 
              onClick={() => setUser(null)}
              className="px-4 py-2 rounded-full border border-red-100 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-500 bg-red-50/50 hover:bg-red-50 transition-all"
            >
              <LogOut size={14} />
              <span>Keluar Akun</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Sidebar Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-primary/60 backdrop-blur-md z-40 md:hidden"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-primary text-cream z-50 flex flex-col md:hidden"
              >
                <div className="p-8 border-b border-white/10 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-serif italic text-cream">Menu</h2>
                    <p className="text-[10px] text-fresh uppercase tracking-widest mt-1 font-bold">
                      {user?.role?.replace('_', ' ')}
                    </p>
                  </div>
                  <button onClick={() => setIsMenuOpen(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="p-4 flex-1 space-y-1">
                  {menuItems.filter(i => i.show).map((item) => (
                    <button
                      key={item.path}
                      onClick={() => {
                        navigate(item.path);
                        setIsMenuOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all",
                        location.pathname === item.path ? "nav-item-active" : "nav-item-hover"
                      )}
                    >
                      <span className="opacity-70">{item.i}</span>
                      <span className="font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="p-6 border-t border-white/10">
                  <button 
                    onClick={() => setUser(null)} 
                    className="w-full flex items-center justify-center gap-3 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-fresh transition-all active:scale-95"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-bold uppercase text-xs tracking-widest">Keluar Akun / Ganti Peran</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <main className="flex-1 w-full p-6 md:p-10 max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

// --- Dummy Pages ---

const DashboardHome = () => {
  const { user } = useAuth();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="col-span-12 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif italic text-primary">Halo, {user?.name}.</h1>
          {user?.businessName ? (
            <p className="text-primary/60 font-medium">Melaporkan dari <span className="text-fresh font-bold">{user.businessName}</span></p>
          ) : (
            <p className="text-primary/60 font-medium">Selamat datang di ekosistem baru Anda.</p>
          )}
        </div>
        <div className="indicator-pill inline-block w-fit bg-fresh/10 text-fresh border-fresh/20">
          ✨ {user?.isDemo ? 'Akun Bisnis Aktif' : 'Akun Baru Terverifikasi'}
        </div>
      </div>

      <div className="col-span-12 md:col-span-4 organic-card">
        <div className="accent-line"></div>
        <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Penjualan</div>
        <div className="text-3xl font-bold text-primary">
          {user?.sales ? `Rp ${(user.sales / 1000000).toFixed(1)}M` : 'Rp 0'}
        </div>
        <div className="mt-4 flex items-center gap-2">
          {user?.sales ? (
            <span className="text-[10px] text-fresh font-bold flex items-center gap-1">↑ 12% bln ini</span>
          ) : (
            <span className="text-primary/30 text-[10px] italic font-bold">Belum ada penjualan</span>
          )}
        </div>
      </div>

      <div className="col-span-12 md:col-span-4 organic-card">
        <div className="accent-line"></div>
        <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">
          {user?.role === 'producer' ? 'Stok e-MAGROW' : 
           user?.role === 'maggot_cultivator' ? 'Stok Kasgot & Maggot' : 'Stok Hasil Panen'}
        </div>
        <div className="text-3xl font-bold text-primary">
          {user?.inventory || 0} <span className="text-lg font-normal">
            {user?.role === 'producer' ? 'Kotak' : 
             user?.role === 'maggot_cultivator' ? 'kg' : 'Item'}
          </span>
        </div>
        <div className="mt-4 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
          <div className={cn(
            "h-full transition-all duration-1000", 
            (user?.inventory || 0) > 100 ? "bg-fresh w-full" : 
            (user?.inventory || 0) > 0 ? "bg-fresh w-1/2" : "bg-primary/5 w-0"
          )}></div>
        </div>
        <div className="mt-2 text-[10px] text-gray-400">
          {(user?.inventory || 0) > 0 ? 'Stok tersedia di gudang' : 'Gudang masih kosong'}
        </div>
      </div>

      <div className="col-span-12 md:col-span-4 organic-card">
        <div className="accent-line"></div>
        <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Pesanan Aktif</div>
        <div className="text-3xl font-bold text-primary">
          {user?.ordersCount ? user.ordersCount.toString().padStart(2, '0') : '00'}{' '}
          <span className="text-lg font-normal text-primary/60">Antrean</span>
        </div>
        <div className="mt-4 text-primary/20 text-xs italic">
          {user?.ordersCount ? 'Semua pesanan diproses tepat waktu' : 'Menunggu pesanan pertama...'}
        </div>
      </div>

      <div className="col-span-12 md:col-span-7 bg-primary rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 h-full flex flex-col">
          <h3 className="text-xl font-serif italic mb-6 text-cream">Pesanan Masuk Terbaru</h3>
          {user?.isDemo ? (
            <div className="space-y-4">
              {[
                { name: 'Tani Jaya Mandiri', amount: '50 Box', time: '10 menit lalu' },
                { name: 'Siti Aminah', amount: '12 Box', time: '1 jam lalu' },
                { name: 'Green Valley Farm', amount: '100 Box', time: '3 jam lalu' }
              ].map((order, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-cream/10 rounded-xl flex items-center justify-center text-xs">📦</div>
                      <div>
                         <p className="font-bold text-sm tracking-tight">{order.name}</p>
                         <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">{order.time}</p>
                      </div>
                   </div>
                   <p className="font-serif italic font-bold">{order.amount}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-8 border-2 border-dashed border-white/10 rounded-3xl">
               <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart className="w-8 h-8 opacity-20" />
               </div>
               <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Belum ada pesanan masuk</p>
            </div>
          )}
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-fresh opacity-20 rounded-full blur-3xl"></div>
      </div>

      <div className="col-span-12 md:col-span-5 bg-white border border-primary/5 rounded-[32px] p-8 flex flex-col shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-primary font-bold uppercase tracking-widest text-xs">Ulasan & Feedback</h3>
          <div className="text-primary/30 font-serif italic text-xl">
            {user?.isDemo ? '4.9 ★' : '-- ★'}
          </div>
        </div>
        {user?.isDemo ? (
          <div className="space-y-4 flex-1">
             <div className="p-4 bg-cream/30 rounded-2xl border border-line">
                <p className="text-xs text-primary/70 font-serif italic">"Pupuk maggot ini sangat jos untuk sawi!"</p>
                <div className="flex justify-between items-center mt-2">
                   <span className="text-[9px] font-bold uppercase text-primary/30 tracking-widest">Anwar Ibrahim</span>
                   <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => <Star key={s} size={7} className="fill-fresh text-fresh" />)}
                   </div>
                </div>
             </div>
             <div className="p-4 bg-cream/30 rounded-2xl border border-line opacity-60">
                <p className="text-xs text-primary/70 font-serif italic">"Pengiriman cepat, packing rapi sekali."</p>
                <div className="flex justify-between items-center mt-2">
                   <span className="text-[9px] font-bold uppercase text-primary/30 tracking-widest">Ibu Sari</span>
                   <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => <Star key={s} size={7} className="fill-fresh text-fresh" />)}
                   </div>
                </div>
             </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-6">
             <p className="text-primary/20 text-[10px] font-bold uppercase tracking-widest italic">Belum ada ulasan pelanggan</p>
          </div>
        )}
        <button 
          className={cn(
            "mt-8 w-full py-4 text-[10px] font-bold rounded-xl uppercase tracking-widest transition-all",
            user?.isDemo ? "bg-primary text-cream hover:bg-opacity-90" : "bg-cream border border-primary/20 text-primary opacity-50 cursor-not-allowed"
          )}
        >
          {user?.isDemo ? 'LIHAT SEMUA ULASAN' : 'DASHBOARD KOSONG'}
        </button>
      </div>
    </div>
  );
};

const AppPage = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      <Router>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/role-selection" element={!user ? <Navigate to="/login" /> : <RoleSelection />} />
          <Route path="/onboarding" element={!user ? <Navigate to="/login" /> : <Onboarding />} />
          <Route path="/" element={!user ? <Navigate to="/login" /> : (!user.role ? <Navigate to="/role-selection" /> : <MainLayout><DashboardHome /></MainLayout>)} />
          
          {/* Shared/Common Routes */}
          <Route path="/stats" element={<MainLayout><SalesStats /></MainLayout>} />
          <Route path="/reviews" element={<MainLayout><Reviews /></MainLayout>} />
          <Route path="/marketplace-crops" element={<MainLayout><Marketplace type="crops" /></MainLayout>} />
          
          {/* Producer Specific */}
          <Route path="/stock" element={<MainLayout><StockManagement /></MainLayout>} />
          <Route path="/orders" element={<MainLayout><IncomingOrders /></MainLayout>} />
          <Route path="/marketplace-raw" element={<MainLayout><Marketplace type="raw" /></MainLayout>} />
          
          {/* Maggot Specific */}
          <Route path="/maggot-store" element={<MainLayout><MaggotStore /></MainLayout>} />
          <Route path="/maggot-orders" element={<MainLayout><IncomingOrders /></MainLayout>} />
          
          {/* Farmer Specific */}
          <Route path="/crops" element={<MainLayout><MonitoringTracking /></MainLayout>} />
          <Route path="/marketplace-needs" element={<MainLayout><Marketplace type="needs" /></MainLayout>} />
          <Route path="/farmer-store" element={<MainLayout><HarvestStore /></MainLayout>} />
          <Route path="/harvest-stock" element={<MainLayout><HarvestStore /></MainLayout>} />
          <Route path="/farmer-orders" element={<MainLayout><IncomingOrders /></MainLayout>} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
};


export default AppPage;
