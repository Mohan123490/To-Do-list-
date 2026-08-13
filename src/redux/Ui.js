import React, { useState } from 'react';
import {useDispatch} from 'react-redux';
import {BrowserRouter,Routes,Route, useNavigate} from 'react-router-dom'


import '../index.css';
import {add} from'./Action'
import Main from '../Main';


    
    
            
          
    function Ui(){
      const [tot,settot]=useState(0);
      const [Taskstatus,setTaskstatus]=useState("");
    const pop=()=>{
        setTaskstatus("Task added Succesfully")
        setTimeout(() => {
          setTaskstatus("");
        }, 1500);
      }
            
  
    const [task,setTask]=useState("");
    const navigate=useNavigate();
      const [showOutput, setShowOutput] = useState(false);
    const dispatch=useDispatch();
    function clear(){
        setTask("");
    }

  return (
    <div>
      <center>
      {Taskstatus && <div className="pop">{Taskstatus}</div>}
      </center>
       
        <div className="h1">
        <h1>To Do App</h1>
        <br></br>
        <h1>Welcome to Task Manager</h1>
        </div>


         <div className='box'>
       
            
           
        
        
    
    <h1>Create New Tasks</h1>
    <br></br>
    <input className='input' placeholder='Enter task' value={task} onChange={(e)=>setTask(e.target.value)}/>
    <button className="button" onClick={()=>{
      pop()
        if(task.length!==0)
        { 
            dispatch(add(task));
            settot(tot+1);
            clear()
        }

        
        }
    }>Add Task</button>

  
    <br/>
    <br/>
    
        
    </div>
    <button className='box' onClick={()=>{setShowOutput(!showOutput) ;
    navigate('/Output');

        
    }}>

       <h1> View task</h1>




    </button>
    {showOutput && <Main/>}


    </div>
    
  )

    }
export default Ui