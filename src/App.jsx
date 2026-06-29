import React from 'react';
import  Home from './Employe/Home';
import View from './Employe/view';
import Add from './Employe/Add';
import {Routes,Route,Link} from 'react-router-dom';


function App(){
  return(
    <div>

  
     <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/view" element={<View/>}/>
      <Route path="/add" element={<Add/>}/>
     </Routes>
     </div>
  );
}

export default App;