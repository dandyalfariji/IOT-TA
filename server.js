import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

let dataSensor = {
    kelembapanMentah: 0,
    persentase: 0,
    ph_value: 7.0,
    waktuUpdate: ""
};

let historyData = [];

// Pre-populate mock history data (last 24 hours) for smooth initial load
const prepopulateHistory = () => {
    const now = new Date();
    for (let i = 24; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        let hours = time.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        const timeStr = `${hours} ${ampm}`;

        historyData.push({
            time: timeStr,
            moisture: Math.floor(40 + Math.random() * 40),
            ph: parseFloat((5.5 + Math.random() * 2).toFixed(1))
        });
    }
};
prepopulateHistory();

// Function to append a new log record to the history list
const addToHistory = (moisture, ph) => {
    const now = new Date();
    let hours = now.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const timeStr = `${hours} ${ampm}`;

    historyData.push({
        time: timeStr,
        moisture: parseFloat(moisture),
        ph: parseFloat(ph)
    });

    if (historyData.length > 24) {
        historyData.shift();
    }
};

// Helper to parse moisture (auto-detects if it is raw analog (1000-4095) or direct percentage (0-100))
const parseMoisture = (val) => {
    const moistureValue = parseFloat(val);
    if (moistureValue <= 100) {
        // Direct percentage value (0-100%)
        const percentage = Math.round(moistureValue);
        const rawSim = Math.round(4095 - (percentage / 100) * (4095 - 1000));
        return { percentage, raw: rawSim };
    } else {
        // Raw analog value (0-4095)
        let hitungPersen = ((4095 - moistureValue) / (4095 - 1000)) * 100;
        if (hitungPersen > 100) hitungPersen = 100;
        if (hitungPersen < 0) hitungPersen = 0;
        return { percentage: Math.round(hitungPersen), raw: Math.round(moistureValue) };
    }
};

// Endpoint for ESP32 Hardware to POST data (supports moisture and/or pH)
app.post('/api/sensor', (req, res) => {
    const { kelembapan, ph_value } = req.body;
    let updated = false;

    if (kelembapan !== undefined) {
        const moistureData = parseMoisture(kelembapan);
        dataSensor.kelembapanMentah = moistureData.raw;
        dataSensor.persentase = moistureData.percentage;
        updated = true;
    }

    if (ph_value !== undefined) {
        dataSensor.ph_value = parseFloat(ph_value);
        updated = true;
    }

    if (updated) {
        dataSensor.waktuUpdate = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
        addToHistory(dataSensor.persentase, dataSensor.ph_value);
        console.log(`[DATA MASUK] Mentah: ${dataSensor.kelembapanMentah} | Persentase: ${dataSensor.persentase}% | pH: ${dataSensor.ph_value}`);
        res.status(200).json({ message: "Data berhasil diterima server!", data: dataSensor, history: historyData });
    } else {
        res.status(400).json({ message: "Gagal, data kelembapan atau ph_value tidak ditemukan" });
    }
});

// Dedicated endpoint for ESP32 to POST pH data only
app.post('/api/sensor-ph', (req, res) => {
    const { ph_value } = req.body;
    if (ph_value !== undefined) {
        dataSensor.ph_value = parseFloat(ph_value);
        dataSensor.waktuUpdate = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
        addToHistory(dataSensor.persentase, dataSensor.ph_value);
        console.log(`[DATA MASUK PH] pH: ${dataSensor.ph_value}`);
        res.status(200).json({ message: "Data pH berhasil diterima server!", data: dataSensor, history: historyData });
    } else {
        res.status(400).json({ message: "Gagal, data ph_value tidak ditemukan" });
    }
});

// Dedicated endpoint for combined sensor data (both moisture percentage and ph_value)
app.post('/api/sensor-data', (req, res) => {
    const { kelembapan, ph_value } = req.body;
    if (kelembapan !== undefined && ph_value !== undefined) {
        const moistureData = parseMoisture(kelembapan);
        dataSensor.kelembapanMentah = moistureData.raw;
        dataSensor.persentase = moistureData.percentage;
        dataSensor.ph_value = parseFloat(ph_value);
        dataSensor.waktuUpdate = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
        
        addToHistory(dataSensor.persentase, dataSensor.ph_value);
        console.log(`[DATA GABUNGAN] Kelembapan: ${dataSensor.persentase}% | pH: ${dataSensor.ph_value} | Raw Sim: ${dataSensor.kelembapanMentah}`);
        res.status(200).json({ message: "Data gabungan berhasil diterima server!", data: dataSensor, history: historyData });
    } else {
        res.status(400).json({ message: "Gagal, data kelembapan atau ph_value tidak ditemukan" });
    }
});

// Endpoint for Frontend Dashboard to GET data
app.get('/api/sensor', (req, res) => {
    res.status(200).json({
        ...dataSensor,
        history: historyData
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀 ===================================================`);
    console.log(`🚀 Server Backend AgriSense AKTIF di http://localhost:${PORT}`);
    console.log(`🚀 Menunggu ketukan data dari ESP32 hardware...`);
    console.log(`======================================================\n`);
});
