import mongoose from 'mongoose';
import Farm from '../model/Farm.js';

let demoFarms = [
  { _id: 'f1', name: 'Green Valley Farm', location: 'Pollachi, Tamil Nadu', area: 5.5, soilType: 'Red soil' },
  { _id: 'f2', name: 'Sunrise Field', location: 'Coimbatore, Tamil Nadu', area: 2.0, soilType: 'Loamy soil' }
];
const databaseReady = () => mongoose.connection.readyState === 1;

export async function getFarms(req, res) {
  res.json(databaseReady() ? await Farm.find().sort({ createdAt: -1 }) : demoFarms);
}
export async function addFarm(req, res) {
  const { name, location, area, soilType } = req.body;
  if (!name?.trim() || !location?.trim()) return res.status(400).json({ message: 'Farm name and location are required.' });
  const farmData = { name, location, area: Number(area) || 0, soilType };
  const farm = databaseReady() ? await Farm.create(farmData) : { _id: `demo-${Date.now()}`, ...farmData };
  if (!databaseReady()) demoFarms.unshift(farm);
  res.status(201).json(farm);
}
