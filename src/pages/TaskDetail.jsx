import { useParams } from 'react-router-dom';
import '../css/TaskDetail.css';


function TaskDetails({tasks}){
      
  const { id } = useParams();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <h2>Task not found</h2>;
  }

  return(
    <>
      <div className="task-details">
        <h1>{task.title}</h1>
        <p>{task.description}</p>
      </div>
    </>
  )
}

export default TaskDetails;