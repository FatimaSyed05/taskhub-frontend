// Fixed: VITE_API_URL now properly configured via Azure env vars
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hostname, setHostname] = useState('Loading...');

  useEffect(() => {
    fetchTasks();
    fetchHealth();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/tasks`);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  const fetchHealth = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/health`);
      setHostname(res.data.hostname);
    } catch (err) {
      setHostname('Backend unreachable');
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await axios.post(`${API_URL}/api/tasks`, { title, description });
      setTitle('');
      setDescription('');
      fetchTasks();
      fetchHealth();
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  const toggleTask = async (id, is_done) => {
    try {
      await axios.patch(`${API_URL}/api/tasks/${id}`, { is_done: !is_done });
      fetchTasks();
      fetchHealth();
    } catch (err) {
      console.error("Error toggling task", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${id}`);
      fetchTasks();
      fetchHealth();
    } catch (err) {
      console.error("Error deleting task", err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>TaskHub</h1>
      <p style={{ color: 'blue', fontWeight: 'bold' }}>
        Served by Backend Instance: {hostname}
      </p>

      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Task Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <input 
          type="text" 
          placeholder="Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 15px' }}>Add Task</button>
      </form>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ padding: '10px', borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ textDecoration: task.is_done ? 'line-through' : 'none' }}>
              <strong>{task.title}</strong> - {task.description}
            </span>
            <div>
              <button onClick={() => toggleTask(task.id, task.is_done)} style={{ marginRight: '10px' }}>
                {task.is_done ? 'Undo' : 'Done'}
              </button>
              <button onClick={() => deleteTask(task.id)} style={{ color: 'red' }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
