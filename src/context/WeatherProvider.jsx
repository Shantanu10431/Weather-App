import React, { useState } from 'react';
import { WeatherContext } from './Context';

export const WeatherProvider = ({ children }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState('New York');
    const [units, setUnits] = useState('m');
    const [apiKey, setApiKey] = useState('708b0442b9a839e2940a24be71ad06fa');

    const value = {
        data, setData,
        loading, setLoading,
        error, setError,
        query, setQuery,
        units, setUnits,
        apiKey, setApiKey
    };

    return (
        <WeatherContext.Provider value={value}>
            {children}
        </WeatherContext.Provider>
    );
};
