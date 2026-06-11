'use client';

import { useState, useEffect } from 'react';
import { Battery, Zap, Car, DollarSign, CalendarDays, Navigation } from 'lucide-react';
import { useBooking } from '@/app/context/BookingContext';

interface Vehicle {
  _id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  batteryCapacity: number;
  range: number;
  currentChargeLevel: number;
  dailyRate: number;
  chargingSpecifications: string;
  images: string[];
  features: string[];
}

export default function FleetPage() {
  const { openBooking } = useBooking();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await fetch('/api/vehicles');
        if (res.ok) {
          const data = await res.json();
          setVehicles(data);
        }
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-[#0a0a0a] z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
              Our Premium Fleet
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
              Experience the future of mobility. Choose from our curated selection of high-performance, zero-emission vehicles.
            </p>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
          </div>
        ) : vehicles.length === 0 ? (
          <div className="text-center py-20 bg-gray-900/50 rounded-3xl border border-gray-800">
            <Car className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-300">No vehicles available</h3>
            <p className="text-gray-500 mt-2">Check back later for new additions to our fleet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <div 
                key={vehicle._id} 
                className="group relative bg-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-3xl overflow-hidden hover:border-green-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.15)] flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-gray-800">
                  {vehicle.images && vehicle.images[0] ? (
                    // Using img instead of Next Image to avoid host configuration issues for demo
                    <img
                      src={vehicle.images[0]}
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-800">
                      <Car className="w-20 h-20 text-gray-600" />
                    </div>
                  )}
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider border border-white/10 text-white">
                      {vehicle.category || 'EV'}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-green-500/90 backdrop-blur-md rounded-full text-xs font-bold text-black shadow-lg">
                      {vehicle.currentChargeLevel}% Charged
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors">
                        {vehicle.make} {vehicle.model}
                      </h2>
                      <p className="text-gray-400 text-sm">{vehicle.year} Edition</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-white">${vehicle.dailyRate}</p>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Per Day</p>
                    </div>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-2xl">
                      <div className="p-2 bg-blue-500/10 rounded-full text-blue-400">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Est. Range</p>
                        <p className="text-sm font-semibold text-gray-200">{vehicle.range} km</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-2xl">
                      <div className="p-2 bg-green-500/10 rounded-full text-green-400">
                        <Battery className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Capacity</p>
                        <p className="text-sm font-semibold text-gray-200">{vehicle.batteryCapacity} kWh</p>
                      </div>
                    </div>
                  </div>

                  {/* Charging Specs */}
                  <div className="mb-6 flex items-start gap-3 p-4 bg-gradient-to-r from-gray-800/50 to-transparent rounded-2xl border-l-2 border-yellow-500/50">
                    <Zap className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-400 mb-1">Charging Spec</p>
                      <p className="text-sm text-gray-200 leading-snug">
                        {vehicle.chargingSpecifications || 'Standard AC/DC Charging supported'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-800">
                    <button
                      onClick={() => openBooking(vehicle._id)}
                      className="w-full flex items-center justify-center gap-2 bg-white text-black py-4 rounded-xl font-bold hover:bg-green-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300"
                    >
                      <CalendarDays className="w-5 h-5" />
                      Book This Vehicle
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
