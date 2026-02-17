import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, History, TrendingUp, Settings, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils'; // Corrected path relative to components/layout

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
            isActive
                ? "bg-glass-300 border-l-4 border-pink-500 shadow-lg text-white font-semibold"
                : "text-white/70 hover:bg-glass-200 hover:text-white"
        )}
    >
        <Icon size={20} className="group-hover:scale-110 transition-transform" />
        <span className="md:inline hidden">{label}</span>
    </NavLink>
);

const Navigation = () => {
    return (
        <nav className="glass-card md:w-64 w-full md:h-[80vh] h-auto flex md:flex-col flex-row md:justify-start justify-between p-4 sticky top-4 md:mr-6 z-50">
            <div className="md:mb-8 mb-0 flex items-center justify-center md:justify-start gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 animate-pulse"></div>
                <h1 className="text-xl font-heading font-bold md:block hidden tracking-wider">AeroWeather</h1>
            </div>

            <div className="flex md:flex-col flex-row gap-2 w-full overflow-x-auto md:overflow-visible">
                <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
                <NavItem to="/forecast" icon={CalendarDays} label="Forecast" />
                <NavItem to="/history" icon={History} label="History" />
                <NavItem to="/analytics" icon={TrendingUp} label="AI Insights" />
                {/* Spacer */}
                <div className="md:flex-grow"></div>
                <NavItem to="/settings" icon={Settings} label="Settings" />
            </div>
        </nav>
    );
};

export default Navigation;
