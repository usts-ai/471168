import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-12"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-xl font-bold mb-4 flex items-center gap-2"
            >
              <span className="text-2xl">🛴</span>
              TrottElec
            </motion.h3>
            <p className="text-gray-400">
              Votre solution de mobilité urbaine électrique. Déplacez-vous librement dans la ville.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Liens utiles</h4>
            <ul className="space-y-2 text-gray-400">
              <motion.li whileHover={{ x: 5, color: '#60A5FA' }}>
                <button className="hover:text-white transition-colors text-left">
                  À propos
                </button>
              </motion.li>
              <motion.li whileHover={{ x: 5, color: '#60A5FA' }}>
                <button className="hover:text-white transition-colors text-left">
                  Comment ça marche
                </button>
              </motion.li>
              <motion.li whileHover={{ x: 5, color: '#60A5FA' }}>
                <button className="hover:text-white transition-colors text-left">
                  Tarifs
                </button>
              </motion.li>
              <motion.li whileHover={{ x: 5, color: '#60A5FA' }}>
                <button className="hover:text-white transition-colors text-left">
                  Support
                </button>
              </motion.li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              {['📘', '📷', '🐦', '💼'].map((icon, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-2xl hover:opacity-80 transition-opacity"
                  aria-label={`Réseau social ${index + 1}`}
                >
                  {icon}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2024 TrottElec. Tous droits réservés.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
