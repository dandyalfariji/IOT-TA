import { Droplets, FlaskConical, Power, Sun } from 'lucide-react';
import { Toggle } from './Toggle';
import { ProgressBar } from './ProgressBar';
import { Sensor } from '../types';

const getSensorConfig = (type: string) => {
  switch (type) {
    case 'moisture': 
      return { icon: Droplets, color: 'bg-blue-400', bg: 'bg-blue-50', text: 'text-blue-500', max: 100 };
    case 'ph': 
      return { icon: FlaskConical, color: 'bg-emerald-400', bg: 'bg-emerald-50', text: 'text-emerald-500', max: 14 };
    case 'light': 
      return { icon: Sun, color: 'bg-orange-400', bg: 'bg-orange-50', text: 'text-orange-500', max: 100 };
    default: 
      return { icon: Power, color: 'bg-gray-400', bg: 'bg-gray-100', text: 'text-gray-500', max: 100 };
  }
};

export function SensorItem({ 
  sensor, 
  onToggle 
}: { 
  sensor: Sensor; 
  onToggle: (id: string, state: boolean) => void;
}) {
  const config = getSensorConfig(sensor.type);
  const Icon = config.icon;

  return (
    <div className={`bg-gray-50 rounded-[1.5rem] p-5 flex flex-col gap-5 border-2 transition-colors ${sensor.isActive ? 'border-transparent shadow-sm' : 'border-gray-100 opacity-80'}`}>
      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-full ${sensor.isActive ? config.bg : 'bg-gray-200'} ${sensor.isActive ? config.text : 'text-gray-500'} transition-colors`}>
            <Icon size={22} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-gray-800 tracking-tight">{sensor.name}</span>
        </div>
        <Toggle checked={sensor.isActive} onChange={(val) => onToggle(sensor.id, val)} />
      </div>

      <div className="flex flex-col gap-2 relative mt-2">
        <div className="flex justify-between text-sm font-semibold items-end px-1">
          <span className={sensor.isActive ? 'text-gray-500' : 'text-gray-400'}>Current Level</span>
          <div className="flex items-baseline gap-0.5">
            <span className={`text-2xl font-black tracking-tighter ${sensor.isActive ? 'text-gray-900' : 'text-gray-500'}`}>
              {sensor.value}
            </span>
            <span className={`font-bold ${sensor.isActive ? 'text-gray-500' : 'text-gray-400'}`}>
              {sensor.unit}
            </span>
          </div>
        </div>
        <ProgressBar 
          value={sensor.value} 
          max={config.max} 
          colorClass={config.color} 
          isActive={sensor.isActive}
        />
        {sensor.type === 'ph' && sensor.isActive && (
          <div className="flex justify-between items-center mt-2 px-1 text-xs font-bold">
            <span className="text-gray-500">Status Tanah</span>
            <span className={`px-3 py-1 rounded-full border text-center font-black select-none shadow-sm transition-all duration-300 ${
              sensor.value < 6.0 
                ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' 
                : sensor.value <= 7.5 
                  ? 'bg-green-50 text-green-700 border-green-200' 
                  : 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse'
            }`}>
              {sensor.value < 6.0 ? 'Asam' : sensor.value <= 7.5 ? 'Netral' : 'Basa'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
