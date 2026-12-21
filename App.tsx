import React, { useState } from 'react';
import { Activity, ArrowLeftRight, BriefcaseBusiness, HeartPulse, Network } from 'lucide-react';
import RabiamApp from './RabiamApp';
import PathMatchApp from './pathmatch/App';

type ModuleKey = 'rabiam' | 'pathmatch';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>('rabiam');

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="fixed inset-x-0 top-0 z-[100] h-12 border-b border-slate-700 bg-slate-950/95 px-3 sm:px-5 flex items-center justify-between shadow-lg backdrop-blur">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white">
            <Network className="h-4 w-4" />
          </div>
          <span className="text-sm font-black tracking-[0.16em] text-white">RABIAM</span>
          <span className="hidden sm:inline text-[10px] text-slate-400 border-l border-slate-700 pl-2 ml-1">Bütünleşik Yetenek Platformu</span>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-900 p-1 border border-slate-700">
          <button
            onClick={() => setActiveModule('rabiam')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all ${
              activeModule === 'rabiam'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <HeartPulse className="h-3.5 w-3.5" />
            <span>RABIAM</span>
            <span className="hidden md:inline opacity-75">· Yetkinlik Yönetimi</span>
          </button>
          <button
            onClick={() => setActiveModule('pathmatch')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all ${
              activeModule === 'pathmatch'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            <span>PathMatch</span>
            <span className="hidden md:inline opacity-75">· Kariyer & İç Mobilite</span>
          </button>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[10px] text-slate-500">
          <Activity className="h-3 w-3 text-emerald-400" />
          <span>Tek platform</span>
        </div>
      </div>

      <div className="pt-12">
        {activeModule === 'rabiam' ? <RabiamApp /> : <PathMatchApp />}
      </div>
    </div>
  );
}
