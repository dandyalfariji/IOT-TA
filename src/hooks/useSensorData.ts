import { useState, useEffect } from 'react';

export interface SensorApiResponse {
  kelembapanMentah: number;
  persentase: number;
  ph_value: number;
  waktuUpdate: string;
  history?: {
    time: string;
    moisture: number;
    ph: number;
  }[];
}

export function useSensorData() {
  const [data, setData] = useState<SensorApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/sensor');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json: SensorApiResponse = await response.json();
        setData(json);
        setError(null);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred');
        }
      }
    };

    // Fetch immediately on mount
    fetchData();

    // Set up polling every 3 seconds
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return { data, error };
}
