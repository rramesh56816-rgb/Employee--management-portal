import { StrictMode, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import './employe.css'

function Add(){
 const navigate = useNavigate();
 const[id,setId] = useState("");
 const [Name,setName] = useState("");
 const [Email,setEmail] = useState("");
 const [Phone,setPhone] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    console.log({Name,Email,Phone });
  }
 return(
    <div className='container'>
      <h2 className='A-head'>Add deatils</h2>
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder="employe Name" value={Name}  onChange={(e) => setName(e.target.value)}></input> <br />
        <input type="text" placeholder="email" value={Email} onChange={(e) => setEmail(e.target.value)}></input><br />
        <input type="number" placeholder="Phone" value={Phone} onChange={(e) => setPhone(e.target.value)}></input><br />
        
        <button className='Add' type="submit">Add Employe </button>
        </form>
    <div className='live'>
        <h3 id="live">Live Preview Section</h3>
        <p>Name  : {Name}</p>
        <p>Email  : {Email}</p>
        <p>Phone : {Phone}</p>
     </div>
           <div className='btn-grp'>
      <button  className='view-' onClick={() => navigate( '/view')}> view list</button>
      </div>
    </div>
 );
}

export default Add;