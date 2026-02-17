import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { generateMockForecast } from '../services/mockData';
import { useWeather } from '../hooks/useWeather';
import { Calendar, Droplets } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Forecast = () => {
    const { query } = useWeather();
    const [forecastData, setForecastData] = useState([]);

    useEffect(() => {
        // Simulate async fetch
        const timer = setTimeout(() => {
            setForecastData(generateMockForecast());
        }, 500);
        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className='flex items-center gap-3 mb-6'>
                <div className='p-3 rounded-xl bg-glass-200'>
                    <Calendar size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-heading font-bold">7-Day Forecast</h1>
                    <p className="text-white/60">Predicted weather for {query}</p>
                </div>
            </div>

            <GlassCard className="h-64 mb-8">
                <h3 className="mb-4 font-semibold text-white/80 uppercase tracking-widest text-sm">Temperature Trend</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={forecastData}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="day_name" stroke="#ffffff80" tick={{ fill: '#fff' }} />
                        <YAxis hide />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '12px', color: '#fff' }} />
                        <Area type="monotone" dataKey="avg_temp" stroke="#8884d8" fillOpacity={1} fill="url(#colorTemp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {forecastData.map((day, idx) => (
                    <GlassCard key={idx} hover className="flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-lg">{day.day_name}</span>
                            <span className="text-sm text-white/50">{day.date}</span>
                        </div>
                        <div className="my-2 text-3xl font-bold">{day.avg_temp}°</div>
                        <div className="flex justify-between items-center text-sm text-white/70">
                            <span>{day.condition}</span>
                            <div className="flex items-center gap-1">
                                <Droplets size={14} /> {day.uv_index * 10}%
                            </div>
                        </div>
                        <div className="w-full bg-glass-300 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500" style={{ width: `${(day.avg_temp / 40) * 100}%` }}></div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
};

export default Forecast;
