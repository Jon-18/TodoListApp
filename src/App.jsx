import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './header/Navbar.jsx';
import CreateTask from './pages/CreateTask.jsx';
import Home from './pages/Home.jsx';
import TaskDetails from './pages/TaskDetail.jsx';

function App() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'First Task',
      description: 'Create a web design'
    },
    {
      id: 2,
      title: 'Second Task',
      description: 'Make a responsive'
    },
    {
      id: 3,
      title: 'Third Task',
      description: 'Create a function'
    }
  ]);

  const addTask = (task) => {
  
    const newTask = {
      ...task,
      id: crypto.randomUUID()
    };
    setTasks([...tasks, newTask]);

    console.log(tasks);
  };

  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home tasks={tasks} setTasks={setTasks}/>} />
          <Route path="/CreateTask" element={<CreateTask addTask={addTask} />} />
          <Route path="/task/:id" element={<TaskDetails tasks={tasks}/>} />
      </Routes>
      </Router>
    </div>
  )
}

export default App
