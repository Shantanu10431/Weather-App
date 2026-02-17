import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { Cloud, Sun, CloudRain, Wind, Droplets } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { current, location } = data;

    // Simple icon mapping (enhance with more conditions later)
    const getIcon = (condition) => {
        const text = condition ? condition[0].toLowerCase() : '';
        if (text.includes('rain')) return <CloudRain size={64} className="text-blue-300" />;
        if (text.includes('cloud')) return <Cloud size={64} className="text-gray-300" />;
        if (text.includes('clear') || text.includes('sun')) return <Sun size={64} className="text-yellow-300" />;
        return <Cloud size={64} className="text-white" />;
    };

    return (
        <GlassCard className="flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            <div className="flex flex-col gap-2">
                <h2 className="text-4xl md:text-6xl font-heading font-bold">{location.name}</h2>
                <p className="text-lg text-white/80">{location.country}</p>
                <div className="mt-4 flex items-center gap-2 bg-glass-200 w-fit px-3 py-1 rounded-full text-sm">
                    <span>{current.weather_descriptions[0]}</span>
                </div>
            </div>

            <div className="flex flex-col items-center">
                {getIcon(current.weather_descriptions)}
                <h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                    {current.temperature}°
                </h1>
            </div>

            <div className="flex flex-col gap-4 text-right">
                <div className='flex flex-col'>
                    <span className='text-sm text-white/60 uppercase tracking-widest'>Feels Like</span>
                    <span className='text-2xl font-semibold'>{current.feelslike}°</span>
                </div>
                <div className='flex flex-col'>
                    <span className='text-sm text-white/60 uppercase tracking-widest'>Time</span>
                    <span className='text-xl'>{location.localtime.split(' ')[1]}</span>
                </div>
            </div>
        </GlassCard>
    );
};

export default CurrentWeather;
