import { addDays, format, subDays } from 'date-fns';

export const generateMockForecast = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = addDays(new Date(), i);
        days.push({
            date: format(date, 'yyyy-MM-dd'),
            day_name: format(date, 'EEEE'),
            avg_temp: Math.floor(Math.random() * (30 - 15) + 15),
            min_temp: Math.floor(Math.random() * (20 - 10) + 10),
            max_temp: Math.floor(Math.random() * (35 - 25) + 25),
            condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rain'][Math.floor(Math.random() * 4)],
            uv_index: Math.floor(Math.random() * 10),
        });
    }
    return days;
};

export const generateMockHistory = () => {
    const history = [];
    for (let i = 30; i > 0; i--) {
        const date = subDays(new Date(), i);
        history.push({
            date: format(date, 'MMM dd'),
            temp: Math.floor(Math.random() * (28 - 12) + 12),
            humidity: Math.floor(Math.random() * (80 - 40) + 40),
        });
    }
    return history;
};

export const generateAIPrediction = (city) => {
    const risks = ['Heat Wave', 'Heavy Rain', 'High Winds', 'None'];
    const risk = risks[Math.floor(Math.random() * risks.length)];
    const confidence = Math.floor(Math.random() * (95 - 60) + 60);

    return {
        summary: `Analysis of atmospheric pressure patterns indicates a ${confidence}% stability in the region around ${city}. We expect consistent conditions for the next 48 hours.`,
        risk: risk,
        confidence: confidence,
        trend: risk === 'None' ? 'Stable' : 'Volatile'
    };
};

export const generateMockCurrentWeather = (query) => {
    return {
        request: {
            type: "City",
            query: query,
            language: "en",
            unit: "m"
        },
        location: {
            name: query,
            country: "Demo Country",
            region: "Demo Region",
            lat: "40.714",
            lon: "-74.006",
            timezone_id: "America/New_York",
            localtime: `2023-09-07 ${new Date().getHours()}:${new Date().getMinutes()}`,
            localtime_epoch: 1567841400,
            utc_offset: "-4.0"
        },
        current: {
            observation_time: "12:14 PM",
            temperature: Math.floor(Math.random() * (30 - 10) + 10),
            weather_code: 113,
            weather_icons: [
                "https://cdn.worldweatheronline.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png"
            ],
            weather_descriptions: [
                ['Sunny', 'Partly cloudy', 'Overcast', 'Rain'][Math.floor(Math.random() * 4)]
            ],
            wind_speed: Math.floor(Math.random() * 20),
            wind_degree: 349,
            wind_dir: "NNW",
            pressure: 1010,
            precip: 0,
            humidity: Math.floor(Math.random() * 100),
            cloudcover: 0,
            feelslike: Math.floor(Math.random() * (32 - 8) + 8),
            uv_index: Math.floor(Math.random() * 10),
            visibility: 16,
            is_day: "yes"
        }
    };
};
