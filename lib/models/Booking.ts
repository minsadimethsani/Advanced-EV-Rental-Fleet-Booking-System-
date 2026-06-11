import mongoose, { Schema, model, models } from 'mongoose';

const BookingSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    pickupLocation: { type: Schema.Types.ObjectId, ref: 'Location' },
    dropoffLocation: { type: Schema.Types.ObjectId, ref: 'Location' },
    totalCost: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Booking = models.Booking || model('Booking', BookingSchema);

export default Booking;
