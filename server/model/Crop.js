import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  variety: { type: String, default: '' },
  area: { type: Number, default: 0 },
  status: { type: String, default: 'Growing' },
  plantedDate: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Crop', cropSchema);
