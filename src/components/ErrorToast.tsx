import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ErrorToast = ({ message, onClose }: { message: string | null; onClose: () => void }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-[100] bg-red-950 border border-red-500 text-red-200 px-6 py-4 rounded-lg shadow-lg max-w-sm flex items-center justify-between gap-4"
        >
          <p className="text-sm font-medium">{message}</p>
          <button onClick={onClose} className="text-red-200 hover:text-white">✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
