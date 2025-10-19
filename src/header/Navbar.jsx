
import { Link } from 'react-router-dom';
import '../css/Navbar.css';

function Navbar() { 

  return ( 
    <>
      <div className="navbar">
        <h1>To Do App</h1>
        <div className="links">
          <Link to="/">Home</Link>
          <Link 
            to="/CreateTask" 
            style= {{
              color: 'white',
              background:'#252525',
              borderRadius: '0.5em',
              padding: '0.4em'
            }}

          >New Task</Link>
        </div>
      </div>
    </>
  )
}

export default Navbar;