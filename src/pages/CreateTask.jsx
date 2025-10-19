import { useState } from 'react';
import '../css/CreateTask.css';


function CreateTask({addTask}){
  const [title, setTitle] = useState('');
  const [description, setdescription] = useState('');
  const [taskId, setTaskId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const task = {title, description};
    addTask(task);
    setTitle('');
    setdescription('');
    
    
  }

  return(
    <>
      <div className="create-task">
        <form onSubmit={handleSubmit}>
          <input type="hidden"         
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
          />
          <label> Title:</label>
            <input 
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <label> Description: </label>
            <textarea     
              type="text"
              required
              value={description}
              onChange={(e) => setdescription(e.target.value)}
            ></textarea>
            <button>Submit</button>
        </form>
      </div>
    </>
  )
}

export default CreateTask;