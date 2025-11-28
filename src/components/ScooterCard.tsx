import React from 'react';
import { motion } from 'framer-motion';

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

interface ScooterCardProps {
  scooter: Scooter;
  onReserve: (scooter: Scooter) => void;
}

const ScooterCard: React.FC<ScooterCardProps> = ({ scooter, onReserve }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
      onClick={() => onReserve(scooter)}
    >
      <div className="relative">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          src={scooter.image}
          alt={scooter.name}
          className="w-full h-48 object-cover"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
        />
        <div className="absolute top-4 right-4">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              scooter.status === 'available'
                ? 'bg-green-500 text-white'
                : 'bg-gray-500 text-white'
            }`}
          >
            {scooter.status === 'available' ? 'Disponible' : 'Indisponible'}
          </motion.div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{scooter.name}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 flex items-center gap-2">
              🔋 Batterie
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${scooter.battery}%` }}
                  transition={{ duration: 0.8 }}
                  className={`h-full ${
                    scooter.battery > 70
                      ? 'bg-green-500'
                      : scooter.battery > 40
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                />
              </div>
              <span className="font-semibold text-gray-900 text-sm">
                {scooter.battery}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600 flex items-center gap-2">
              📍 Distance
            </span>
            <span className="font-semibold text-gray-900">
              {scooter.distance} km
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600 flex items-center gap-2">
              💰 Prix
            </span>
            <span className="font-bold text-[#0D47A1] text-lg">
              {scooter.price}€ / min
            </span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-[#0D47A1] to-[#1976D2] text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
        >
          Réserver
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ScooterCard;
