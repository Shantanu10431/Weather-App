import { useContext } from 'react';
import { WeatherContext } from '../context/Context';

export const useWeather = () => useContext(WeatherContext);
