import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ message, show = true }) {
    if (!show) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.3 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                className="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50"
            >
                {message}
            </motion.div>
        </AnimatePresence>
    );
} 