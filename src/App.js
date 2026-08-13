
import './App.css';
import { Provider } from 'react-redux';
import Output from './redux/Output';
import { Store } from './redux/Store';
import Ui from './redux/Ui';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PopD from './PopD';
import Input from './Input';


function App() {
  return (
    <>

<center>
   
    <Provider store={Store}>
     < BrowserRouter>
          <Routes>
              <Route path='/' element={<Ui/>}/>
              <Route path='/Output' element={<Output/>}/>
                
             

            
          </Routes>
  
  </BrowserRouter>
     
      {/* <Output/> */}
      
   
      


    </Provider>
    
    </center>
    </>
  )
}

export default App