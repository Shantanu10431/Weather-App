import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { generateAIPrediction } from '../services/mockData';
import { useWeather } from '../hooks/useWeather';
import { TrendingUp, BrainCircuit, AlertTriangle, Check } from 'lucide-react';

const Analytics = () => {
    const { query } = useWeather();
    const [prediction, setPrediction] = useState(null);

    useEffect(() => {
        setPrediction(generateAIPrediction(query));
    }, [query]);

    if (!prediction) return null;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className='flex items-center gap-3 mb-6'>
                <div className='p-3 rounded-xl bg-glass-200'>
                    <BrainCircuit size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-heading font-bold">AI Weather Insights</h1>
                    <p className="text-white/60">Predictive analysis model v2.1</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Analysis Card */}
                <GlassCard className="col-span-1 md:col-span-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <BrainCircuit size={120} />
                    </div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <TrendingUp size={20} className="text-green-400" /> Pattern Analysis
                    </h3>
                    <p className="text-lg leading-relaxed text-white/90">
                        {prediction.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <span className="bg-glass-200 px-3 py-1 rounded-full text-sm border border-white/10">Pressure Systems</span>
                        <span className="bg-glass-200 px-3 py-1 rounded-full text-sm border border-white/10">Historical Patterns</span>
                        <span className="bg-glass-200 px-3 py-1 rounded-full text-sm border border-white/10">Satellite Telemetry</span>
                    </div>
                </GlassCard>

                {/* Confidence Score */}
                <GlassCard className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-glass-100 to-glass-200">
                    <h3 className="text-white/60 uppercase tracking-widest text-sm mb-4">Model Confidence</h3>
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="3" />
                            <path strokeDasharray={`${prediction.confidence}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={prediction.confidence > 80 ? "#4ade80" : "#fbbf24"} strokeWidth="3" />
                        </svg>
                        <span className="absolute text-3xl font-bold">{prediction.confidence}%</span>
                    </div>
                </GlassCard>
            </div>

            {/* Risk Factors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard className="border-l-4 border-yellow-400">
                    <h3 className="font-bold flex items-center gap-2 mb-2">
                        <AlertTriangle size={20} className="text-yellow-400" /> Risk Assessment
                    </h3>
                    <p className="text-white/80">Primary concern: <span className="font-bold text-white">{prediction.risk}</span></p>
                    <p className="text-sm text-white/60 mt-1">Based on varying atmospheric instability in the upcoming 7 days.</p>
                </GlassCard>

                <GlassCard className="border-l-4 border-blue-400">
                    <h3 className="font-bold mb-2">Trend Direction</h3>
                    <p className="text-2xl font-light">{prediction.trend}</p>
                    <p className="text-sm text-white/60 mt-1">Overall weather pattern behavior.</p>
                </GlassCard>
            </div>
        </div>
    );
};

export default Analytics;
