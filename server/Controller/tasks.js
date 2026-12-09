import mongoose from 'mongoose';
import Task from '../model/Task.js';

let demoTasks = [
  { _id: 't1', title: 'Check irrigation pipes', category: 'Irrigation', dueDate: '2026-12-10', completed: false },
  { _id: 't2', title: 'Inspect tomato leaves', category: 'Crop care', dueDate: '2026-12-11', completed: false },
  { _id: 't3', title: 'Prepare compost', category: 'Soil health', dueDate: '2026-12-08', completed: true }
];
const databaseReady = () => mongoose.connection.readyState === 1;

export async function getTasks(req, res) {
  res.json(databaseReady() ? await Task.find().sort({ createdAt: -1 }) : demoTasks);
}
export async function addTask(req, res) {
  const { title, category, dueDate, completed } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Task title is required.' });
  const taskData = { title, category, dueDate, completed: Boolean(completed) };
  const task = databaseReady() ? await Task.create(taskData) : { _id: `demo-${Date.now()}`, ...taskData };
  if (!databaseReady()) demoTasks.unshift(task);
  res.status(201).json(task);
}
export async function updateTask(req, res) {
  const { completed } = req.body;
  if (databaseReady()) {
    const task = await Task.findByIdAndUpdate(req.params.id, { completed }, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    return res.json(task);
  }
  const task = demoTasks.find(item => item._id === req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found.' });
  task.completed = Boolean(completed);
  res.json(task);
}
