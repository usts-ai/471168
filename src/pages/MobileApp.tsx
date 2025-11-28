import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScooterCard from '../components/ScooterCard';
import MapView from '../components/MapView';
import Header from '../components/Header';
import Footer from '../components/Footer';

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

const MobileApp: React.FC = () => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedScooter, setSelectedScooter] = useState<Scooter | null>(null);
  const [scooters] = useState<Scooter[]>([
    {
      id: '1',
      name: 'Trottinette Pro X1',
      battery: 85,
      distance: 0.3,
      price: 1.50,
      location: { lat: 48.8566, lng: 2.3522 },
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4bdc6e3a?w=400&h=300&fit=crop',
      status: 'available'
    },
    {
      id: '2',
      name: 'Trottinette Elite S2',
      battery: 92,
      distance: 0.5,
      price: 1.50,
      location: { lat: 48.8584, lng: 2.2945 },
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop',
      status: 'available'
    },
    {
      id: '3',
      name: 'Trottinette Speed T3',
      battery: 78,
      distance: 0.8,
      price: 1.50,
      location: { lat: 48.8606, lng: 2.3376 },
      image: 'https://images.unsplash.com/photo-1606313564209-e7532de3b2ab?w=400&h=300&fit=crop',
      status: 'available'
    },
    {
      id: '4',
      name: 'Trottinette Urban U4',
      battery: 65,
      distance: 1.2,
      price: 1.50,
      location: { lat: 48.8534, lng: 2.3488 },
      image: 'https://images.unsplash.com/photo-1606312619070-d48b4bdc6e3a?w=400&h=300&fit=crop',
      status: 'available'
    },
    {
      id: '5',
      name: 'Trottinette Flex F5',
      battery: 95,
      distance: 0.4,
      price: 1.50,
      location: { lat: 48.8627, lng: 2.2874 },
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=300&fit=crop',
      status: 'available'
    },
    {
      id: '6',
      name: 'Trottinette Power P6',
      battery: 70,
      distance: 1.5,
      price: 1.50,
      location: { lat: 48.8556, lng: 2.3122 },
      image: 'https://images.unsplash.com/photo-1606313564209-e7532de3b2ab?w=400&h=300&fit=crop',
      status: 'available'
    }
  ]);

  const handleReserve = (scooter: Scooter) => {
    setSelectedScooter(scooter);
  };

  const closeReservation = () => {
    setSelectedScooter(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 py-6"
      >
        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-2"
          >
            Trouvez votre trottinette
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-lg"
          >
            {scooters.length} trottinettes disponibles près de vous
          </motion.p>
        </div>

        <div className="flex gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('map')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              viewMode === 'map'
                ? 'bg-[#0D47A1] text-white shadow-lg'
                : 'bg-white text-gray-700 shadow-md'
            }`}
          >
            Carte
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('list')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              viewMode === 'list'
                ? 'bg-[#0D47A1] text-white shadow-lg'
                : 'bg-white text-gray-700 shadow-md'
            }`}
          >
            Liste
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'map' ? (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <MapView scooters={scooters} onReserve={handleReserve} />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {scooters.map((scooter, index) => (
                <motion.div
                  key={scooter.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ScooterCard scooter={scooter} onReserve={handleReserve} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedScooter && (
          <ReservationModal scooter={selectedScooter} onClose={closeReservation} />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

interface ReservationModalProps {
  scooter: Scooter;
  onClose: () => void;
}

const ReservationModal: React.FC<ReservationModalProps> = ({ scooter, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-900">{scooter.name}</h2>
          <motion.button
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </motion.button>
        </div>

        <motion.img
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          src={scooter.image}
          alt={scooter.name}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Batterie</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${scooter.battery}%` }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className={`h-full ${
                    scooter.battery > 70 ? 'bg-green-500' : scooter.battery > 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>
              <span className="font-semibold text-gray-900">{scooter.battery}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600">Distance</span>
            <span className="font-semibold text-gray-900">{scooter.distance} km</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-600">Prix</span>
            <span className="font-bold text-[#0D47A1] text-xl">{scooter.price}€ / min</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-[#0D47A1] to-[#1976D2] text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Réserver maintenant
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default MobileApp;
