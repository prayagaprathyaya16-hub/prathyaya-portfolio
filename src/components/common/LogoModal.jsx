import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Pop-up modal showcasing the brand monogram logo in full detail.
 * Supports Esc key, backdrop click, and light/dark themes.
 */
export function LogoModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Prathyaya MV Logo"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
          />

          {/* Pop-up Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8 sm:p-10 shadow-2xl flex flex-col items-center text-center"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Logo Pop-up"
              className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-zinc-500 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Enlarged Logo */}
            <motion.div
              initial={{ scale: 0.9, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.05 }}
              className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center p-3 mb-5"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="Prathyaya MV Brand Monogram"
                className="w-full h-full object-contain invert dark:invert-0 drop-shadow-sm"
              />
            </motion.div>

            {/* Brand Title */}
            <h3 className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white uppercase">
              PRATHYAYA MV
            </h3>
            <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tracking-widest uppercase mt-1">
              Fashion Technologist · NIFT
            </p>

            {/* 4 Accent Dots */}
            <div className="flex items-center gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default LogoModal;
