export type SensorType = 'moisture' | 'ph' | 'light' | 'temperature';

export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  value: number;
  unit: string;
  isActive: boolean;
}

export interface ChartDataPoint {
  time: string;
  moisture: number;
  ph: number;
}

export type LahanStatus = 'aman' | 'warning' | 'kritis';

export interface Lahan {
  id: string;
  name: string;
  sensors: Sensor[];
  status: LahanStatus;
  recommendation: string | null;
  chartData: ChartDataPoint[];
  lastUpdate?: string;
}

export interface ActivityLog {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'warning' | 'error';
}
