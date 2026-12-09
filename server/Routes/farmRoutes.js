import { Router } from 'express';
import { getFarms, addFarm } from '../Controller/farms.js';

const router = Router();
router.get('/', getFarms);
router.post('/', addFarm);
export default router;
