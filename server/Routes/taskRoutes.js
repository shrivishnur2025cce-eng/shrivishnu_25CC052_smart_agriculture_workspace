import { Router } from 'express';
import { getTasks, addTask, updateTask } from '../Controller/tasks.js';

const router = Router();
router.get('/', getTasks);
router.post('/', addTask);
router.patch('/:id', updateTask);
export default router;
