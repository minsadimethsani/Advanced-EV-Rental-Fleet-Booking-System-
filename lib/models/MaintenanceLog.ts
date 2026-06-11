import mongoose, { Schema, model, models } from 'mongoose';

const MaintenanceLogSchema = new Schema(
  {
    vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    date: { type: Date, required: true },
    description: { type: String, required: true },
    cost: { type: Number },
    performedBy: { type: String },
    status: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed'],
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

const MaintenanceLog = models.MaintenanceLog || model('MaintenanceLog', MaintenanceLogSchema);

export default MaintenanceLog;
