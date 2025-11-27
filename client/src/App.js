import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Récupérer les tâches depuis le backend
  useEffect(() => {
    axios.get('http://localhost:5000/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  // Ajouter une tâche
  const handleAddTask = () => {
    if (!newTask) return;
    axios.post('http://localhost:5000/tasks', { title: newTask })
      .then(res => {
        setTasks([...tasks, res.data]); // ajouter la tâche à l'état
        setNewTask(''); // vider le champ
      })
      .catch(err => console.log(err));
  };

  // Supprimer une tâche
  const handleDeleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(() => setTasks(tasks.filter(task => task._id !== id)))
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Liste des tâches</h1>
      <input
        type="text"
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
        placeholder="Ajouter une tâche"
      />
      <button onClick={handleAddTask}>Ajouter</button>

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.title} 
            <button onClick={() => handleDeleteTask(task._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
