import mongoose from 'mongoose';

const farmSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  area: { type: Number, default: 0 },
  soilType: { type: String, default: 'Loamy soil' }
}, { timestamps: true });

export default mongoose.model('Farm', farmSchema);
