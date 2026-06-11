import mongoose, { Schema, model, models } from 'mongoose';

const VehicleSchema = new Schema(
  {
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    licensePlate: { type: String, required: true, unique: true },
    batteryCapacity: { type: Number }, // in kWh
    range: { type: Number }, // in miles or km
    currentChargeLevel: { type: Number, min: 0, max: 100 }, // percentage
    status: {
      type: String,
      enum: ['available', 'rented', 'maintenance', 'charging'],
      default: 'available',
    },
    location: { type: Schema.Types.ObjectId, ref: 'Location' },
    dailyRate: { type: Number, required: true },
    images: [{ type: String }],
    features: [{ type: String }],
    category: { type: String },
    chargingSpecifications: { type: String },
  },
  { timestamps: true }
);

const Vehicle = models.Vehicle || model('Vehicle', VehicleSchema);

export default Vehicle;
