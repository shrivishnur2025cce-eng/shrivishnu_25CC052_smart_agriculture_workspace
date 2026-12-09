import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import cropRoutes from './Routes/cropRoutes.js';
import farmRoutes from './Routes/farmRoutes.js';
import taskRoutes from './Routes/taskRoutes.js';
import assistantRoutes from './Routes/assistantRoutes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to FarmWorks AI API', status: 'running' });
});
app.use('/api/crops', cropRoutes);
app.use('/api/farms', farmRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/assistant', assistantRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
await connectDB();
app.listen(PORT, () => console.log(`FarmWorks AI server running at http://localhost:${PORT}`));
