import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Crops from './pages/Crops';
import Farms from './pages/Farms';
import Tasks from './pages/Tasks';
import Weather from './pages/Weather';
import Assistant from './pages/Assistant';
import { demoCrops, demoFarms, demoTasks } from './data/demoData';
import { getCrops, getFarms, getTasks, createCrop, createFarm, createTask, updateTask } from './services/api';

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [crops, setCrops] = useState(demoCrops);
  const [farms, setFarms] = useState(demoFarms);
  const [tasks, setTasks] = useState(demoTasks);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [cropData, farmData, taskData] = await Promise.all([getCrops(), getFarms(), getTasks()]);
        setCrops(cropData); setFarms(farmData); setTasks(taskData);
      } catch {
        setNotice('Showing sample data. Start the backend to enable saving.');
      }
    }
    loadData();
  }, []);

  async function addItem(apiCall, setter, item) {
    try {
      const saved = await apiCall(item);
      setter(current => [saved, ...current]);
      setNotice('Saved successfully.');
    } catch {
      const localItem = { ...item, _id: `local-${Date.now()}` };
      setter(current => [localItem, ...current]);
      setNotice('Saved in this session only. Check that the backend is running.');
    }
  }

  async function toggleTask(id, completed) {
    try {
      const updated = await updateTask(id, completed);
      setTasks(current => current.map(task => task._id === id ? updated : task));
    } catch {
      setTasks(current => current.map(task => task._id === id ? { ...task, completed } : task));
    }
  }

  let page;
  if (activePage === 'Dashboard') page = <Dashboard crops={crops} farms={farms} tasks={tasks} onNavigate={setActivePage} />;
  if (activePage === 'Crops') page = <Crops crops={crops} onAdd={item => addItem(createCrop, setCrops, item)} />;
  if (activePage === 'Farms') page = <Farms farms={farms} onAdd={item => addItem(createFarm, setFarms, item)} />;
  if (activePage === 'Tasks') page = <Tasks tasks={tasks} onAdd={item => addItem(createTask, setTasks, item)} onToggle={toggleTask} />;
  if (activePage === 'Weather') page = <Weather />;
  if (activePage === 'AI Assistant') page = <Assistant />;

  return <div className="app-shell"><Sidebar activePage={activePage} onNavigate={setActivePage} /><main className="main-area"><Topbar page={activePage} />{notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')}>×</button></div>}<div className="page-content">{page}</div><footer>© 2026 FarmWorks AI · Smart Agriculture Workspace</footer></main></div>;
}
