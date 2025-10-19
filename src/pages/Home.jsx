import { useState } from "react";
import { Link } from 'react-router-dom';
import '../css/Home.css';

function Home({tasks, setTasks}) {
  const [isOpen, setIsOpen] = useState(false);
  const [updateTitle, setUpdateTitle] = useState('');
  const [updateDescription, setUpdateDescription] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const deleteTask = (taskId) => {
    const newTasks = tasks.filter(task => task.id != taskId);
    setTasks(newTasks);
  }

  const selectTask = (openModal, taskId) => {
    setIsOpen(openModal);
    setSelectedTaskId(taskId);
    const task = tasks.find(task => task.id === taskId);
    if (task) {
      setUpdateTitle(task.title);
      setUpdateDescription(task.description);
    }
  }

  const updateTask = (e) =>{
    e.preventDefault();
    const updatedTasks = tasks.map(task => {
        if (task.id === selectedTaskId) {
          return { ...task, title: updateTitle, description: updateDescription };
        }
        return task;
      });
      
    setTasks(updatedTasks);
    setIsOpen(false); // close modal after update
    setSelectedTaskId(null); // reset
  }

  return (
    <>
      <div className="todo-container">
        <div className="todo-list">
          <h1>Your To Do App</h1>
            {tasks.map((task) => (
              <div className="todo-preview" key={task.id}>
                <Link to={`/task/${task.id}`}>
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </Link>
                <button onClick={() => selectTask(true, task.id)} className="update-button">Update</button>
                <button onClick={() => deleteTask(task.id)} className="delete-button">Delete</button>
              </div>
            ))}
        </div>
      </div>
      {isOpen && 
        <div className='modal-container'>
          <div className='modal-content'>
            <div className="modal-title">
              <h2>Update your task</h2>
              <button 
                className="close-button"
                onClick={() => setIsOpen(false)}
              >
                <img className="image-close-button" src='./image/cross.png' alt="Close" />
              </button>
            </div>
            <div className="create-task">
              <form onSubmit={updateTask}>
                <label> Title:</label>
                  <input 
                    type="text"
                    required
                    value={updateTitle}
                    onChange={(e) => setUpdateTitle(e.target.value)}
                  />
                  <label> Description: </label>
                  <textarea     
                    type="text"
                    required
                    value={updateDescription}
                    onChange={(e) => setUpdateDescription(e.target.value)}
                  ></textarea>
                  <button>Submit</button>
                </form>
            </div>
          </div>
        </div>    
      }
    </>
  )
}

export default Home