import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '../types';

export function AnalyticsChart({ data }: { data: ChartDataPoint[] }) {
  return (
    <div className="h-48 w-full mt-6">
      <h3 className="text-sm font-bold text-gray-500 mb-4 px-1 uppercase tracking-wider">Tren 24 Jam Terakhir</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#60A5FA" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34D399" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#34D399" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            minTickGap={30}
          />
          <YAxis 
            yAxisId="left" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            domain={[4, 9]} // pH scale 
          />
          <Tooltip 
            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            labelStyle={{ fontWeight: 'bold', color: '#374151' }}
          />
          <Area 
            yAxisId="left"
            type="monotone" 
            dataKey="moisture" 
            name="Kelembapan (%)"
            stroke="#60A5FA" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorMoisture)" 
          />
          <Area 
            yAxisId="right"
            type="monotone" 
            dataKey="ph" 
            name="pH Tanah"
            stroke="#34D399" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPh)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
