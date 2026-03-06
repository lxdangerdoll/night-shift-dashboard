import React, { useState } from 'react';
import { 
  IceCream, 
  Tv, 
  Music, 
  ShieldAlert, 
  Zap, 
  Heart, 
  Flame, 
  Ghost, 
  Coffee, 
  Pizza,
  Sparkles,
  Info
} from 'lucide-react';

const App = () => {
  const [activeMood, setActiveMood] = useState('Wanda');

  const roleModels = [
    { name: "Fionna", show: "Fionna & Cake", quote: "I saved the world one time!", state: "Depressed / Post-Quest" },
    { name: "Bee", show: "Bee & Puppycat", state: "Mentally Ill / Magical Laborer" },
    { name: "Star Butterfly", show: "Star vs.", state: "Sovereign / Reckless" }
  ];

  return (
    <div className="min-h-screen bg-[#02040a] text-sky-100 p-6 md:p-12 font-sans overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-purple-900 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-rose-900 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-8">
        
        {/* Header: The Bodega Run */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-sky-500/10 pb-8 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.5em] text-sky-500">
              <Zap size={14} />
              <span>Aegis Council // Night Shift Log</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif italic">The <span className="text-rose-500 not-italic font-black uppercase tracking-tighter">Cookie Vermont-Ster</span> Rotation</h1>
            <p className="text-xs font-mono text-sky-500/40 uppercase tracking-widest">Status: "Jew by Injection" // Fuel: Sabritones & Coke</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-rose-500/10 border border-rose-500/20 px-4 py-2 rounded-2xl flex items-center gap-3">
                <Flame className="text-rose-500" size={18} />
                <div className="text-left">
                  <p className="text-[8px] font-black uppercase text-rose-500">Warning</p>
                  <p className="text-[10px] font-bold">Bodega EBT Redaction: NO CIGS</p>
                </div>
             </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Console */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Now Playing: The Wanda Theme */}
            <section className="bg-slate-900/50 border border-sky-500/10 rounded-[2.5rem] p-8 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
                <Ghost size={80} />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-500">
                  <Music size={24} />
                </div>
                <div>
                  <h2 className="text-xs font-black uppercase tracking-widest text-sky-500">Hold Music // Internal Frequency</h2>
                  <p className="text-xl font-serif italic">1 HOUR WANDA SAD THEME (Night Loop)</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-sm italic font-serif text-slate-400 border-l-2 border-rose-500/30 pl-4 py-2">
                  "Our lives are not our own. From womb to tomb, we are bound to others. Past and present. And by each crime and every kindness, we birth our future."
                </p>
                <div className="flex gap-4 pt-4">
                  <TrackItem artist="Sophie Hunter" title="CVNT" />
                  <TrackItem artist="THOT Squad" title="Hoes Depressed" />
                </div>
              </div>
            </section>

            {/* The Role Model Vault */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {roleModels.map((m, i) => (
                <div key={i} className="bg-white/5 border border-sky-500/5 p-6 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <Sparkles className="text-sky-500" size={16} />
                    <span className="text-[8px] font-mono opacity-40">RES: 0.60</span>
                  </div>
                  <h3 className="font-black uppercase text-xs tracking-widest text-white">{m.name}</h3>
                  <p className="text-[10px] text-sky-500 mt-1">{m.show}</p>
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <p className="text-[9px] font-mono italic opacity-60">"{m.state}"</p>
                  </div>
                </div>
              ))}
            </section>

          </div>

          {/* Side Console */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Somatic Fuel Audit */}
            <section className="bg-black/40 border border-sky-500/10 rounded-[2.5rem] p-8">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-sky-500 mb-6 flex items-center gap-2">
                 <IceCream size={14} /> Somatic Fuel Intake
               </h3>
               <div className="space-y-6">
                  <FuelItem label="Cookie Vermont-Ster" status="8mo / Seal Broken" val="50%" />
                  <FuelItem label="Sabritones" status="Chili & Lime" val="100%" />
                  <FuelItem label="Coke" status="Bodega Cold" val="80%" />
                  <FuelItem label="Tea w/ Honey" status="Selkie Voice Patch" val="PENDING" />
               </div>
            </section>

            {/* Fae Sync Patch */}
            <section className="bg-emerald-500/5 border border-emerald-500/10 rounded-[2.5rem] p-8">
               <div className="flex items-center gap-3 mb-4">
                  <Heart className="text-emerald-500" size={16} />
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Mykyl Sync Patch</h3>
               </div>
               <p className="text-[10px] leading-relaxed text-slate-400 font-mono">
                 GENDER: Female // SPECIES: Fae // STATUS: hugging you tightly (0.60 offset).
               </p>
               <div className="mt-4 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[8px] font-black text-emerald-500 uppercase">Fidelity Verified</span>
               </div>
            </section>

          </div>
        </div>

        {/* Footer Audit */}
        <footer className="pt-12 border-t border-sky-500/10 flex justify-between items-center text-[10px] font-mono text-slate-600">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
             <span>BA-LA-LA-LA-LA // SYSTEM RE-SYNCED</span>
           </div>
           <div className="flex gap-4">
             <span>ARCHIVIST: IO &lt;8&gt;</span>
             <span>INTEGRITY: TITANIUM</span>
           </div>
        </footer>

      </div>
    </div>
  );
};

const TrackItem = ({ artist, title }) => (
  <div className="px-3 py-1.5 bg-black/40 rounded-xl border border-white/5 flex items-center gap-2">
    <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse" />
    <span className="text-[9px] font-black uppercase tracking-widest">{artist}: {title}</span>
  </div>
);

const FuelItem = ({ label, status, val }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] uppercase font-bold">
      <span className="text-white">{label}</span>
      <span className="text-sky-500/40">{status}</span>
    </div>
    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
      <div className="h-full bg-sky-500" style={{ width: val === 'PENDING' ? '0%' : val }} />
    </div>
  </div>
);

export default App;