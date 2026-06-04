import { Lahan, ActivityLog } from './types';

const generateMockChartData = () => {
  const data = [];
  const now = new Date();
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    // formatting time to nicely show Hour AM/PM
    let hours = time.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const timeStr = `${hours} ${ampm}`;

    data.push({
      time: timeStr,
      moisture: Math.floor(40 + Math.random() * 40),
      ph: parseFloat((5.5 + Math.random() * 2).toFixed(1)),
    });
  }
  return data;
};

export const initialLahanData: Lahan[] = [
  {
    id: 'l1',
    name: 'Kebun Tomat Area A',
    status: 'warning',
    recommendation: 'Tanah terlalu kering. Rekomendasi: Nyalakan penyiram air sekarang.',
    sensors: [
      { id: 's1', name: 'Soil Moisture', type: 'moisture', value: 38, unit: '%', isActive: false },
      { id: 's2', name: 'Soil pH Level', type: 'ph', value: 6.8, unit: 'pH', isActive: true },
      { id: 's3', name: 'Light Intensity', type: 'light', value: 85, unit: '%', isActive: false },
    ],
    chartData: generateMockChartData(),
  },
  {
    id: 'l2',
    name: 'Greenhouse Selada',
    status: 'aman',
    recommendation: 'Kondisi optimal. Tidak ada tindakan yang diperlukan saat ini.',
    sensors: [
      { id: 's4', name: 'Soil Moisture', type: 'moisture', value: 72, unit: '%', isActive: true },
      { id: 's5', name: 'Soil pH Level', type: 'ph', value: 6.5, unit: 'pH', isActive: true }
    ],
    chartData: generateMockChartData(),
  },
  {
    id: 'l3',
    name: 'Ladang Cabai B',
    status: 'kritis',
    recommendation: 'Tanah terlalu asam (pH 5.2). Rekomendasi: Berikan kapur dolomit segera.',
    sensors: [
      { id: 's6', name: 'Soil Moisture', type: 'moisture', value: 65, unit: '%', isActive: true },
      { id: 's7', name: 'Soil pH Level', type: 'ph', value: 5.2, unit: 'pH', isActive: false }
    ],
    chartData: generateMockChartData(),
  }
];

export const activityLogs: ActivityLog[] = [
  { id: 'log1', time: '10:05 AM', message: 'Perhatian: pH drop di Ladang Cabai B (pH 5.2)', type: 'error' },
  { id: 'log2', time: '09:30 AM', message: 'Penyiram otomatis ditunda di Greenhouse Selada', type: 'info' },
  { id: 'log3', time: '08:00 AM', message: 'Kelembapan drop di bawah 40% di Tomat Area A', type: 'warning' },
];
