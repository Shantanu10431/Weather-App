import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className, hover = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={cn(
                "glass-card p-6 relative overflow-hidden",
                hover && "hover:bg-glass-200 hover:scale-[1.01] transition-transform duration-300 cursor-pointer",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};
