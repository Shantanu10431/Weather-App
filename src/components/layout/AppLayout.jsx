import React from 'react';

const AppLayout = ({ children }) => {
    return (
        <div className="min-h-screen w-full relative overflow-x-hidden text-white font-sans selection:bg-pink-500 selection:text-white">
            {/* Dynamic Background Elements - Blobs/Gradients */}
            <div className="fixed inset-0 z-[-1] pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"></div>
                <div className="absolute top-[40%] left-[30%] w-72 h-72 bg-pink-500/20 rounded-full blur-3xl mix-blend-overlay"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 p-4 md:p-8 max-w-7xl mx-auto">
                {children}
            </div>
        </div>
    );
};

export default AppLayout;
