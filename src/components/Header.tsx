import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-[#0D47A1] to-[#1976D2] text-white shadow-lg sticky top-0 z-40"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-3xl"
            >
              🛴
            </motion.div>
            <h1 className="text-2xl font-bold">TrottElec</h1>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            <motion.button
              whileHover={{ y: -2 }}
              className="hover:text-yellow-300 transition-colors"
            >
              Accueil
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              className="hover:text-yellow-300 transition-colors"
            >
              Mes trajets
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              className="hover:text-yellow-300 transition-colors"
            >
              Profil
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            {menuOpen ? '✕' : '☰'}
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden mt-4 overflow-hidden"
            >
              <div className="flex flex-col gap-3 pb-4">
                <motion.button
                  whileHover={{ x: 5 }}
                  className="hover:text-yellow-300 transition-colors text-left"
                >
                  Accueil
                </motion.button>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="hover:text-yellow-300 transition-colors text-left"
                >
                  Mes trajets
                </motion.button>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="hover:text-yellow-300 transition-colors text-left"
                >
                  Profil
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
