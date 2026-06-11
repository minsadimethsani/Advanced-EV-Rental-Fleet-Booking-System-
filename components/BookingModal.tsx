'use client';

import { useState, useEffect } from 'react';
import { Calendar, User, Mail, Car, CheckCircle2, AlertCircle, Loader2, X } from 'lucide-react';
import { useBooking } from '@/app/context/BookingContext';

interface Vehicle {
  _id: string;
  make: string;
  model: string;
  category: string;
  dailyRate: number;
}

export default function BookingModal() {
  const { isBookingOpen, closeBooking, selectedVehicleId } = useBooking();
  
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    vehicleId: '',
    startDate: '',
    endDate: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch vehicles once when modal opens
  useEffect(() => {
    if (isBookingOpen && vehicles.length === 0) {
      const fetchVehicles = async () => {
        try {
          const res = await fetch('/api/vehicles');
          if (res.ok) {
            const data = await res.json();
            setVehicles(data);
          }
        } catch (err) {
          console.error('Failed to fetch vehicles', err);
        } finally {
          setLoadingVehicles(false);
        }
      };
      fetchVehicles();
    }
  }, [isBookingOpen, vehicles.length]);

  // Update vehicleId if selected from context
  useEffect(() => {
    if (selectedVehicleId) {
      setFormData(prev => ({ ...prev, vehicleId: selectedVehicleId }));
    }
  }, [selectedVehicleId]);

  // Reset state when modal is closed
  useEffect(() => {
    if (!isBookingOpen) {
      setTimeout(() => {
        setSuccess(false);
        setError('');
        setFormData({
          userName: '',
          email: '',
          vehicleId: '',
          startDate: '',
          endDate: '',
        });
      }, 300);
    }
  }, [isBookingOpen]);

  if (!isBookingOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.userName || !formData.email || !formData.vehicleId || !formData.startDate || !formData.endDate) {
      setError('All fields are required.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const now = new Date();

    if (start < now) {
      setError('Pickup date cannot be in the past.');
      return false;
    }

    if (start >= end) {
      setError('Return date must be after the pickup date.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit booking');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-10 shadow-2xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-600"></div>
        
        <button 
          onClick={closeBooking}
          className="absolute top-6 right-6 text-gray-400 hover:text-white bg-gray-800 p-2 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-10">
            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
            <p className="text-gray-400 mb-8">
              Your EV reservation has been successfully placed. We've sent the details to {formData.email}.
            </p>
            <button 
              onClick={closeBooking}
              className="bg-green-500 text-black px-8 py-3 rounded-xl font-bold hover:bg-green-400 transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
                Reserve Your EV
              </h2>
              <p className="text-gray-400">Complete the form below to secure your premium vehicle.</p>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-start gap-3 animate-pulse">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2 border-b border-gray-800 pb-2">
                  <User className="w-5 h-5 text-green-500" />
                  Personal Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-500" />
                      </div>
                      <input
                        type="text"
                        name="userName"
                        required
                        value={formData.userName}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-gray-600"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-500" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-gray-600"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2 border-b border-gray-800 pb-2">
                  <Car className="w-5 h-5 text-green-500" />
                  Vehicle Selection
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Choose Model</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Car className="h-5 w-5 text-gray-500" />
                    </div>
                    <select
                      name="vehicleId"
                      required
                      value={formData.vehicleId}
                      onChange={handleChange}
                      disabled={loadingVehicles}
                      className="w-full pl-11 pr-10 py-3 bg-black/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white appearance-none disabled:opacity-50"
                    >
                      <option value="" disabled>Select a vehicle...</option>
                      {vehicles.map((v) => (
                        <option key={v._id} value={v._id}>
                          {v.make} {v.model} ({v.category}) - ${v.dailyRate}/day
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2 border-b border-gray-800 pb-2">
                  <Calendar className="w-5 h-5 text-green-500" />
                  Rental Duration
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Pickup Date & Time</label>
                    <input
                      type="datetime-local"
                      name="startDate"
                      required
                      min={new Date().toISOString().slice(0, 16)}
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Return Date & Time</label>
                    <input
                      type="datetime-local"
                      name="endDate"
                      required
                      min={formData.startDate || new Date().toISOString().slice(0, 16)}
                      value={formData.endDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-black py-4 rounded-xl font-bold text-lg hover:from-green-400 hover:to-emerald-500 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processing Reservation...
                    </>
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
