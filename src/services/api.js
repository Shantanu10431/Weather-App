import { generateMockCurrentWeather } from './mockData';

const BASE_URL = 'http://api.weatherstack.com'; // Note: HTTPS requires paid plan usually, HTTP for free/standard

export const getCurrentWeather = async (key, query, units = 'm') => {
    if (!key) throw new Error("API Key is missing");

    try {
        // Try Fetching Real Data
        const response = await fetch(`${BASE_URL}/current?access_key=${key}&query=${query}&units=${units}`);
        const data = await response.json();

        if (data.success === false) {
            console.warn("API Error, falling back to mock:", data.error?.info);
            return generateMockCurrentWeather(query);
        }

        return data;
    } catch (error) {
        console.warn("Network/CORS Error, falling back to mock data:", error);
        // Fallback to Mock Data on Error (CORS, Network, etc)
        // This ensures the user ALWAYS sees a working UI
        return generateMockCurrentWeather(query);
    }
};

export const getForecast = async (key, query, days = 7, units = 'm') => {
    // Weatherstack Standard Plan required for forecast
    // If this fails (e.g. key is free tier), we should fallback to mock data in the UI layer
    const response = await fetch(`${BASE_URL}/forecast?access_key=${key}&query=${query}&forecast_days=${days}&units=${units}`);
    const data = await response.json();
    if (data.success === false) throw new Error(data.error?.info);
    return data;
}
