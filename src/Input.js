import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { edit } from './redux/Action';


function Input({id,setinp,settotal}) {
    const dispatch=useDispatch();
    
    const [editt,seteditt]=useState("");

    function handle(){

        dispatch(edit(id,editt));
        setinp(false)

    }
     function handleno(){

      
        setinp(false)

    }
  return (
    <div>

 <div className='delc'>
     <input className="in" onChange={(e)=>seteditt(e.target.value)}/>

            
            <br/>
            
          <button className='btnedit' onClick={handle}>Update</button>
            <button className='btndel' onClick={handleno}>Cancel</button>
            


        </div>
       



    </div>
  )
}

export default Input