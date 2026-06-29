
import { useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import './employe.css';

function View() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(responce => {
        return responce.json()
      }).then ((data) => {setEmployees (data);
        setLoading(false);
      })
  },[])


  useEffect(() => {
    let count = 0;

    const interval = setInterval(() => {
      count++;

      if (count >= employees.length) {
        setDisplayCount(employees.length);
        clearInterval(interval);
      } else {
        setDisplayCount(count);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [employees]);


  if (loading){
    return (  
      <div className="loading-container">
      <div className="spinner"></div>
      <h3> Wait a minute...</h3>
     </div>
  );
  }
  
  return ( 
    <div className='list'>

      <h2 className='view-head'>workers deatils</h2>
      <h3 className='total'>Total Employees: {displayCount}</h3>
      <div className='box'> 
      {employees.map((employee) => (
        <div key={employee.id} className='employe-deatils'>
          <h3>Name: {employee.name}</h3>
          <p>Email: {employee.email}</p>
          <p>Mobile.no: {employee.phone}</p> 
        </div>
      ))}
      </div>
      <button  className='Homebtn' onClick={() => navigate( '/')}> Home</button>
    </div>
  );
}

export default View;