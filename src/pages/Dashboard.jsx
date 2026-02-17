import React, { useEffect } from 'react';
import { useWeather } from '../hooks/useWeather';
import { getCurrentWeather } from '../services/api';
import CurrentWeather from '../components/CurrentWeather';
import LocationStats from '../components/LocationStats';
import SearchBox from '../components/SearchBox';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { data, setData, loading, setLoading, error, setError, query, setQuery, apiKey } = useWeather();
    // ... rest of component same as before, no changes needed inside logic
    // WAIT, I need to include the rest of the component body or write_to_file will replace it with truncated content?
    // write_to_file replaces EVERYTHING. I must provide full content.

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const weatherData = await getCurrentWeather(apiKey, query);
                setData(weatherData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (query && apiKey) {
            fetchData();
        }
    }, [query, apiKey, setData, setError, setLoading]);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold">Weather Dashboard</h1>
                    <p className="text-white/60">Real-time weather insights</p>
                </div>
                <SearchBox onSearch={setQuery} />
            </div>

            {loading && (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="animate-spin text-white w-12 h-12" />
                </div>
            )}

            {error && (
                <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-xl text-center text-red-200 backdrop-blur-md">
                    Error: {error}
                </div>
            )}

            {data && !loading && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <CurrentWeather data={data} />
                    <LocationStats data={data} />
                </motion.div>
            )}
        </div>
    );
};

export default Dashboard;
