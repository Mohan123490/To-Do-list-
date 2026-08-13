import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setcheck } from './Action';
import { Outlet, useNavigate } from 'react-router-dom';
import PopD from '../PopD';
import Input from '../Input';
import Flip from '../Flip';

function Output() {
  const navi = useNavigate();
  const [completed, seTcompleted] = useState(0);
  const [ckd,setckd]=useState(false);
  const [inp, setinp] = useState(false);
  const [pop, setpop] = useState(false);
  const [did,setdid]=useState();
  const [iid,setiid]=useState();
  const [total,settotal]=useState(0);

  const data = useSelector((st) => st.datas);
  const dispatch = useDispatch();
  const tot = data.length
const ratio = total === 0 ? 0 : completed / tot
const pct = ratio * 100




  return (
    <>
    <div className='flp' style={{marginTop:'10px'}}>
    <h1 >completed : {completed}</h1>
    </div>


       {pop && <PopD id={did} setpop={setpop} settotal={settotal} total={total}/>} 
       {inp && <Input id={iid} setinp={setinp} />}

      <div className="box">
        <h1>Tasks</h1>
        <br />

     
       
        

        <ul style={{ listStyleType: 'disc' }}>
          {data.map((a) => (
           
            <div key={a.id}>
              
              
              <input
                className="ckbox"
                type="checkbox"
                id={a.id}
                onChange={(e) => {
                  dispatch(setcheck(e.target.checked, a.id));
                 
                  if (e.target.checked) {
                    setckd(true);

                    
                    seTcompleted(completed + 1);
                  } else if (completed !== 0) {
                    seTcompleted(completed - 1);
                  }else{
                    setckd(false);



                  }
                }}
              />
              
              
              
              {a.check?<Flip/>:<div style={{ display: 'inline-block' }} className="container">
                &nbsp;&nbsp;{a.task}
                <br />

                <button
                  className="btndel"
                  onClick={() => {
                     setdid(a.id);
           
                    setpop(true);
                    
                  }}
                >
                  Delete
                </button>
                

                <button
                  className="btnedit"
                  onClick={() => {
                     
            setiid(a.id);
                    setinp(true);
                   
                  }}
                >
                  Edit
                </button>
               
              </div>
}
            </div>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Output;
