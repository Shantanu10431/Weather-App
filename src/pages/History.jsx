import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { generateMockHistory } from '../services/mockData';
import { useWeather } from '../hooks/useWeather';
import { History as HistoryIcon } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const HistoryPage = () => {
    const { query } = useWeather();
    const [historyData, setHistoryData] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setHistoryData(generateMockHistory());
        }, 500);
        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className='flex items-center gap-3 mb-6'>
                <div className='p-3 rounded-xl bg-glass-200'>
                    <HistoryIcon size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-heading font-bold">Historical Data</h1>
                    <p className="text-white/60">Past 30 days analysis for {query}</p>
                </div>
            </div>

            <GlassCard className="h-96">
                <h3 className="mb-4 font-semibold text-white/80 uppercase tracking-widest text-sm">Temperature & Humidity Trends</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" vertical={false} />
                        <XAxis dataKey="date" stroke="#ffffff80" tick={{ fill: '#fff' }} />
                        <YAxis yAxisId="left" stroke="#8884d8" />
                        <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '12px', color: '#fff' }} />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#8884d8" activeDot={{ r: 8 }} name="Temp (°C)" strokeWidth={3} />
                        <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#82ca9d" name="Humidity (%)" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="text-center py-8">
                    <p className="text-white/60">Average Temp</p>
                    <p className="text-4xl font-bold mt-2">22°C</p>
                </GlassCard>
                <GlassCard className="text-center py-8">
                    <p className="text-white/60">Wettest Day</p>
                    <p className="text-4xl font-bold mt-2">Oct 12</p>
                </GlassCard>
                <GlassCard className="text-center py-8">
                    <p className="text-white/60">Highest Wind</p>
                    <p className="text-4xl font-bold mt-2">24 km/h</p>
                </GlassCard>
            </div>
        </div>
    );
};

export default HistoryPage;
