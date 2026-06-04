import { Plus, MapPin, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Lahan } from '../types';
import { SensorItem } from './SensorItem';
import { AnalyticsChart } from './AnalyticsChart';

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'aman':
      return { text: '✅ Aman: Optimal', bg: 'bg-green-100', textCol: 'text-green-700', border: 'border-green-200', Icon: CheckCircle2 };
    case 'warning':
      return { text: 'Butuh Perhatian', bg: 'bg-orange-100', textCol: 'text-orange-700', border: 'border-orange-200', Icon: AlertCircle };
    case 'kritis':
      return { text: '⚠️ Kritis: Tindakan Dibutuhkan', bg: 'bg-red-100', textCol: 'text-red-700', border: 'border-red-200', Icon: ShieldAlert };
    default:
      return { text: 'Menunggu Data', bg: 'bg-gray-100', textCol: 'text-gray-700', border: 'border-gray-200', Icon: AlertCircle };
  }
};

export function LahanCard({ 
  lahan, 
  onToggleSensor 
}: { 
  lahan: Lahan; 
  onToggleSensor: (lId: string, sId: string, val: boolean) => void 
}) {
  const statusConfig = getStatusConfig(lahan.status);
  const StatusIcon = statusConfig.Icon;

  return (
    <div className="bg-white rounded-[2.5rem] p-6 lg:p-8 shadow-md shadow-gray-200/50 border border-gray-100 flex flex-col gap-6 w-full transition-transform hover:-translate-y-1 duration-300">
      
      {/* Header and Status Badge */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start gap-4">
          <div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${statusConfig.bg} ${statusConfig.border} ${statusConfig.textCol} text-sm font-bold mb-3 shadow-sm`}>
              <StatusIcon size={16} strokeWidth={2.5} />
              {statusConfig.text}
            </div>
            <div className="flex flex-col gap-1 mb-1">
              <div className="flex items-center gap-1.5 text-gray-500 text-xs font-bold tracking-wide uppercase">
                <MapPin size={14} strokeWidth={3} className="text-[#FFD000]" />
                Location Area
              </div>
              {lahan.lastUpdate && (
                <div className="text-[10px] text-gray-400 font-semibold tracking-wide">
                  Terakhir diperbarui: {lahan.lastUpdate}
                </div>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{lahan.name}</h2>
          </div>
          <button 
            className="flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD000] text-black hover:bg-black hover:text-[#FFD000] transition-colors active:scale-95 shrink-0 shadow-md"
            title="Add Sensor"
          >
            <Plus size={24} strokeWidth={3} />
          </button>
        </div>
        
        {/* Recommendation Box */}
        {lahan.recommendation && (
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 text-sm md:text-base font-medium text-gray-700 shadow-inner">
            {lahan.recommendation}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {lahan.sensors.map(sensor => (
          <SensorItem 
            key={sensor.id} 
            sensor={sensor} 
            onToggle={(sId, val) => onToggleSensor(lahan.id, sId, val)} 
          />
        ))}
      </div>

      {/* Interactive Analytics & Charts */}
      {lahan.chartData && lahan.chartData.length > 0 && (
        <div className="mt-2 border-t border-gray-100 pt-4">
          <AnalyticsChart data={lahan.chartData} />
        </div>
      )}
    </div>
  );
}
