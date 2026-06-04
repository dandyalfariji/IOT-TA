/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState, useEffect } from 'react';
import { Plus, Leaf, Bell, Info, AlertTriangle, XCircle, Activity } from 'lucide-react';
import { initialLahanData, activityLogs } from './data';
import { LahanCard } from './components/LahanCard';
import { ActivityLog } from './types';
import { useSensorData } from './hooks/useSensorData';

const getLogIcon = (type: ActivityLog['type']) => {
  switch (type) {
    case 'info': return <Info size={18} className="text-blue-500" />;
    case 'warning': return <AlertTriangle size={18} className="text-orange-500" />;
    case 'error': return <XCircle size={18} className="text-red-500" />;
    default: return <Info size={18} className="text-gray-500" />;
  }
};

export default function App() {
  const [lahans, setLahans] = useState(initialLahanData);
  const { data: sensorData, error: sensorError } = useSensorData();

  useEffect(() => {
    if (sensorData) {
      setLahans(prev => {
        const newLahans = [...prev];
        const lahanIndex = newLahans.findIndex(l => l.id === 'l1');
        
        if (lahanIndex !== -1) {
          const lahan = { ...newLahans[lahanIndex] };
          
          // Copy and update sensors in a single array to keep state clean
          const sensors = [...lahan.sensors];
          
          const moistureIndex = sensors.findIndex(s => s.type === 'moisture');
          if (moistureIndex !== -1) {
            sensors[moistureIndex] = {
              ...sensors[moistureIndex],
              value: sensorData.persentase
            };
          }

          const phIndex = sensors.findIndex(s => s.type === 'ph');
          if (phIndex !== -1 && sensorData.ph_value !== undefined) {
            sensors[phIndex] = {
              ...sensors[phIndex],
              value: sensorData.ph_value
            };
          }
          
          lahan.sensors = sensors;

          // Bind real-time database history to chart data
          if (sensorData.history && sensorData.history.length > 0) {
            lahan.chartData = sensorData.history.map(point => ({
              time: point.time,
              moisture: point.moisture,
              ph: point.ph
            }));
          }

          // Determine status & recommendation based on both moisture & pH
          const isDry = sensorData.persentase < 40;
          const ph = sensorData.ph_value;
          
          let recommendations = [];
          let status: 'aman' | 'warning' | 'kritis' = 'aman';

          if (isDry) {
            status = 'kritis';
            recommendations.push('Tanah terlalu kering (siram air segera)');
          }

          if (ph < 6.0) {
            if (ph < 5.0) {
              status = 'kritis';
            } else if (status !== 'kritis') {
              status = 'warning';
            }
            recommendations.push(`Tanah terlalu asam (pH ${ph}, berikan kapur dolomit)`);
          } else if (ph > 7.5) {
            if (ph > 8.5) {
              status = 'kritis';
            } else if (status !== 'kritis') {
              status = 'warning';
            }
            recommendations.push(`Tanah terlalu basa (pH ${ph}, berikan belerang elemental)`);
          }

          lahan.status = status;
          if (recommendations.length > 0) {
            lahan.recommendation = `Rekomendasi: ${recommendations.join(' & ')}.`;
          } else {
            lahan.recommendation = 'Kondisi tanah sangat baik. Rekomendasi: Pertahankan kelembapan saat ini.';
          }
          
          // Store lastUpdate string
          (lahan as any).lastUpdate = sensorData.waktuUpdate;
          
          newLahans[lahanIndex] = lahan;
        }
        return newLahans;
      });
    }
  }, [sensorData]);

  const handleToggle = (lahanId: string, sensorId: string, state: boolean) => {
    setLahans(prev => prev.map(l =>
      l.id === lahanId
        ? { ...l, sensors: l.sensors.map(s => s.id === sensorId ? { ...s, isActive: state } : s) }
        : l
    ));
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans selection:bg-[#FFD000] selection:text-black text-gray-900 pb-20">
      <header className="bg-[#FFD000] px-6 py-10 md:py-14 rounded-b-[3rem] shadow-sm mb-10 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 p-32 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-gray-900 p-3.5 rounded-2xl text-[#FFD000] shadow-md shadow-gray-900/20">
              <Leaf size={32} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-1">AgriSense</h1>
              <p className="text-gray-900/80 font-bold text-lg tracking-wide">Smart Farm Monitoring</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-3.5 bg-yellow-400 hover:bg-yellow-300 transition-colors rounded-full text-gray-900 shadow-sm disabled:opacity-50">
              <Bell size={24} strokeWidth={2.5} />
              <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-2 border-yellow-400 rounded-full animate-pulse"></span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-900 text-white px-7 py-4 rounded-full font-bold hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-900/20 w-fit">
              <Plus size={22} strokeWidth={3} className="text-[#FFD000]" />
              <span className="tracking-wide text-[15px]">Add New Lahan</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          <div className="lg:col-span-2 grid gap-8">
            {lahans.map(lahan => (
              <LahanCard key={lahan.id} lahan={lahan} onToggleSensor={handleToggle} />
            ))}
          </div>

          <aside className="lg:col-span-1 bg-white rounded-[2.5rem] p-6 lg:p-8 shadow-md shadow-gray-200/50 border border-gray-100 flex flex-col gap-6 sticky top-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-yellow-50 text-yellow-600 rounded-full">
                <Activity size={20} strokeWidth={2.5} />
              </div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Aktivitas Terakhir</h2>
            </div>
            
            <div className="flex flex-col gap-4">
              {activityLogs.map(log => (
                <div key={log.id} className="flex gap-4 items-start p-3 hover:bg-gray-50 rounded-2xl transition-colors">
                  <div className="mt-0.5">
                    {getLogIcon(log.type)}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-gray-800 leading-snug">{log.message}</span>
                    <span className="text-xs font-bold text-gray-400 tracking-wide">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
