import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.log('MONGO_URI not set. Starting with temporary demo data.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.log('MongoDB is not available. Using temporary demo data.');
    console.log(`Database message: ${error.message}`);
  }
}
