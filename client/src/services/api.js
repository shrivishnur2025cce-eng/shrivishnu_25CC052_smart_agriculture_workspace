const API_URL = 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

export const getCrops = () => request('/crops');
export const createCrop = (crop) => request('/crops', {
  method: 'POST',
  body: JSON.stringify(crop)
});
export const getFarms = () => request('/farms');
export const createFarm = (farm) => request('/farms', {
  method: 'POST',
  body: JSON.stringify(farm)
});
export const getTasks = () => request('/tasks');
export const createTask = (task) => request('/tasks', {
  method: 'POST',
  body: JSON.stringify(task)
});
export const updateTask = (id, completed) => request(`/tasks/${id}`, {
  method: 'PATCH',
  body: JSON.stringify({ completed })
});
export const askAssistant = (question, crop) => request('/assistant', {
  method: 'POST',
  body: JSON.stringify({ question, crop })
});
