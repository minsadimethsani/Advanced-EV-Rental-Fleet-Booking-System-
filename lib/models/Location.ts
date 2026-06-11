import mongoose, { Schema, model, models } from 'mongoose';

const LocationSchema = new Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    coordinates: {
      latitude: { type: Number },
      longitude: { type: Number },
    },
    capacity: { type: Number },
    hasChargingStation: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Location = models.Location || model('Location', LocationSchema);

export default Location;
