import mongoose from 'mongoose';

// Shape and validation rules for one food donation
const donationSchema = new mongoose.Schema(
  {
    food: { type: String, required: [true, 'Food name is required'], trim: true, maxlength: 80 },
    servings: {
      type: Number,
      required: [true, 'Servings is required'],
      min: [1, 'Servings must be at least 1'],
    },
    location: { type: String, required: [true, 'Pickup location is required'], trim: true },
    contact: {
      type: String,
      required: [true, 'Contact number is required'],
      match: [/^\d{10}$/, 'Contact must be a 10-digit number'],
    },
    expiresAt: {
      type: Date,
      required: [true, 'Best-before time is required'],
      validate: [(date) => date > new Date(), 'Best-before time must be in the future'],
    },
    status: { type: String, enum: ['available', 'claimed'], default: 'available' },
    claimedBy: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Donation', donationSchema);
