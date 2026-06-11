import mongoose, { Schema, model, models } from 'mongoose';

const InquirySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String }, // Optional, for corporate fleet inquiries
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'in_progress', 'resolved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

const Inquiry = models.Inquiry || model('Inquiry', InquirySchema);

export default Inquiry;
