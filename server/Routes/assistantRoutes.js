import { Router } from 'express';
import { getSuggestion } from '../Controller/assistant.js';

const router = Router();
router.post('/', getSuggestion);
export default router;
