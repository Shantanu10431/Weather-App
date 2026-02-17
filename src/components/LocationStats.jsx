import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { Wind, Droplets, Sun, Gauge } from 'lucide-react';

const StatItem = ({ icon: Icon, label, value, unit }) => (
    <div className="flex items-center gap-4">
        <div className="p-3 bg-glass-200 rounded-full">
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <p className="text-sm text-white/60 uppercase">{label}</p>
            <p className="text-xl font-semibold">{value} <span className="text-sm font-normal text-white/70">{unit}</span></p>
        </div>
    </div>
);

const LocationStats = ({ data }) => {
    if (!data) return null;
    const { current } = data;

    return (
        <GlassCard className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatItem icon={Wind} label="Wind Speed" value={current.wind_speed} unit="km/h" />
            <StatItem icon={Droplets} label="Humidity" value={current.humidity} unit="%" />
            <StatItem icon={Sun} label="UV Index" value={current.uv_index} unit="" />
            <StatItem icon={Gauge} label="Pressure" value={current.pressure} unit="mb" />
        </GlassCard>
    );
};

export default LocationStats;
