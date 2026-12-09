import { Router } from 'express';
import { getCrops, addCrop } from '../Controller/crops.js';

const router = Router();
router.get('/', getCrops);
router.post('/', addCrop);
export default router;
