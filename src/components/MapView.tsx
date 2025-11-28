import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Scooter {
  id: string;
  name: string;
  battery: number;
  distance: number;
  price: number;
  location: { lat: number; lng: number };
  image: string;
  status: 'available' | 'reserved' | 'in-use';
}

interface MapViewProps {
  scooters: Scooter[];
  onReserve: (scooter: Scooter) => void;
}

const MapView: React.FC<MapViewProps> = ({ scooters, onReserve }) => {
  const [selectedScooter, setSelectedScooter] = useState<Scooter | null>(null);

  const handleMarkerClick = (scooter: Scooter) => {
    setSelectedScooter(scooter);
  };

  return (
    <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden" style={{ height: '600px' }}>
      <div
        className="w-full h-full bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D47A1]/20 to-[#1976D2]/20" />

        {scooters.map((scooter, index) => (
          <motion.div
            key={scooter.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.2, zIndex: 10 }}
            whileTap={{ scale: 0.9 }}
            className="absolute cursor-pointer"
            style={{
              left: `${20 + (index % 3) * 30}%`,
              top: `${25 + Math.floor(index / 3) * 30}%`,
            }}
            onClick={() => handleMarkerClick(scooter)}
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <div className="bg-[#0D47A1] text-white rounded-full p-3 shadow-lg">
                <span className="text-2xl">🛴</span>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white rounded-lg shadow-xl p-2 whitespace-nowrap"
              >
                <div className="text-xs font-semibold text-gray-900">
                  {scooter.name}
                </div>
                <div className="text-xs text-gray-600">
                  {scooter.distance} km • {scooter.battery}%
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <span>📍</span>
            <span>Paris, France</span>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">
                {scooters.length} trottinettes disponibles
              </span>
              <span className="text-sm text-gray-600">
                Cliquez sur un marqueur pour plus d&apos;infos
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {scooters.slice(0, 3).map((scooter) => (
                <motion.div
                  key={scooter.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onReserve(scooter)}
                  className="flex-shrink-0 bg-gradient-to-br from-[#0D47A1] to-[#1976D2] text-white rounded-lg p-3 min-w-[120px] cursor-pointer"
                >
                  <div className="text-xs font-semibold mb-1">{scooter.name}</div>
                  <div className="text-xs opacity-90">
                    {scooter.distance} km • {scooter.battery}%
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selectedScooter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedScooter(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedScooter.name}
                </h3>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedScooter(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </motion.button>
              </div>

              <img
                src={selectedScooter.image}
                alt={selectedScooter.name}
                className="w-full h-40 object-cover rounded-xl mb-4"
              />

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Batterie</span>
                  <span className="font-semibold">{selectedScooter.battery}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-semibold">{selectedScooter.distance} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prix</span>
                  <span className="font-bold text-[#0D47A1]">
                    {selectedScooter.price}€ / min
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onReserve(selectedScooter);
                  setSelectedScooter(null);
                }}
                className="w-full bg-gradient-to-r from-[#0D47A1] to-[#1976D2] text-white py-3 rounded-xl font-semibold"
              >
                Réserver
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapView;
