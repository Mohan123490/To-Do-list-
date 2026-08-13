
import { useDispatch } from 'react-redux'
import { del } from './redux/Action';
import { useLocation, useOutletContext } from 'react-router-dom';

function PopD({id,setpop,settotal,total}) {
   
    const dispatch=useDispatch();
 
    function handleyes(){
        dispatch(del(id));
        settotal(total-1);
        setpop(false);
    }
    function handleno(){
        setpop(false);
    }
  return (
    <div style={{backgroundColor:'#2a2a2a'}}>
<center>
        <div className='delc'>

            <h3>Do You Want To Delete This Task ?</h3>
            <h3>Your Action Cannot be Undone</h3>
            <br/>

            <button className='btndel' onClick={handleyes}>Yes</button>
            <button className='btnedit' onClick={handleno}>No</button>


        </div>
        </center>




    </div>
  )
}

export default PopD