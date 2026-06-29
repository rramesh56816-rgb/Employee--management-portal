import { useState , useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './employe.css';


function Home() {
    const navigate = useNavigate();
    const [displayCount , setDisplayCount] = useState(0)
      
    useEffect(() => {
  let count = 0;

  const interval = setInterval(() => {
    count++;

    if (count > 52) {
      clearInterval(interval);
    } else {
      setDisplayCount(count);
    }
  }, 100);

  return () => clearInterval(interval);
}, []);

  return (
    <div className="portal">

      <div className='home-'>

      <h1 className='heading'>Employee Management Portal</h1> 

      <h2 className="wel" >Welcome!</h2>

      <p className='sub'>
        Manage employee information efficiently and stay updated with employee details.
      </p>
      <div className='btn-grp'>
      <button  className='view' onClick={() => navigate( '/view')}> view list</button>
      <button  className='add' onClick={() => navigate('/Add')}>Add list</button>
      </div>

      </div>
     <div className='h-pg'>
       <h3 className='total-'>Total Employees 👤: {displayCount}</h3>
       <h3 className='total-'> Branches 🏢: 5</h3>
       <h3 className='total-'>Role 💻:  react.js Dev</h3>
     </div>

    </div>
  );
}

export default Home;