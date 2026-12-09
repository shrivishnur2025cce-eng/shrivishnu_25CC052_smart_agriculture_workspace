import mongoose from 'mongoose';
import Crop from '../model/Crop.js';

let demoCrops = [
  { _id: 'c1', name: 'Rice', variety: 'ADT rice', area: 2.5, status: 'Growing', plantedDate: '2026-11-10' },
  { _id: 'c2', name: 'Tomato', variety: 'Hybrid', area: 1.2, status: 'Healthy', plantedDate: '2026-10-28' },
  { _id: 'c3', name: 'Banana', variety: 'Poovan', area: 1.8, status: 'Growing', plantedDate: '2026-09-15' }
];
const databaseReady = () => mongoose.connection.readyState === 1;

export async function getCrops(req, res) {
  const crops = databaseReady() ? await Crop.find().sort({ createdAt: -1 }) : demoCrops;
  res.json(crops);
}
export async function addCrop(req, res) {
  const { name, variety, area, status, plantedDate } = req.body;
  if (!name?.trim()) return res.status(400).json({ message: 'Crop name is required.' });
  const cropData = { name, variety, area: Number(area) || 0, status, plantedDate };
  const crop = databaseReady() ? await Crop.create(cropData) : { _id: `demo-${Date.now()}`, ...cropData };
  if (!databaseReady()) demoCrops.unshift(crop);
  res.status(201).json(crop);
}
