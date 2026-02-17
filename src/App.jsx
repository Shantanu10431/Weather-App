import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WeatherProvider } from './context/WeatherProvider';
import AppLayout from './components/layout/AppLayout';
import Navigation from './components/layout/Navigation';

// Real Pages
import Dashboard from './pages/Dashboard';
import Forecast from './pages/Forecast';
import HistoryPage from './pages/History';
import Analytics from './pages/Analytics';

function App() {
  return (
    <WeatherProvider>
      <Router>
        <AppLayout>
          <div className="flex md:flex-row flex-col min-h-[85vh]">
            <Navigation />

            <main className="flex-1 min-w-0 mt-4 md:mt-0 p-2 md:p-6 overflow-hidden">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/forecast" element={<Forecast />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<div className='p-8 glass-card text-center text-xl'>Settings Panel - User preferences go here.</div>} />
              </Routes>
            </main>
          </div>
        </AppLayout>
      </Router>
    </WeatherProvider>
  );
}

export default App;
