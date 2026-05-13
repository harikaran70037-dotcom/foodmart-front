import logo from './logo.svg';
import Nav from './files/Nav';
import Home from './files/Home';
import Demo from './files/Demo';
import Pro from './files/Pro';
import Fruit from './files/Fruit';
import Ext from './files/Ext';
import Veg from './files/Veg';
import Juice from './files/Juice';
import { BrowserRouter, Form, Route, Routes } from 'react-router-dom';
import New from './files/New';
// import { Router } from 'express';
import "./App.css"
import Snaks from './files/Snaks';
import Sweet from './files/Sweet';
import Vegfood from './files/Vegfood';
import Nonveg from './files/Nonveg';
import CartPage from './files/Cartpage';
import UploadForm from './files/UploadForm';
import Testing from './files/Testing';
import Edit from './files/Edit';
import Updateform1 from './files/Updateform1';
import Updateform2 from './files/Updateform2';
import Register from './files/Register';
import Login from './files/Login';
import ProtectedRoute from './files/ProtectedRoute';
import Validation from './files/Validation';

function App() {
  return (
    <div  className='fullproject'>
      <BrowserRouter>
    
      <Nav/>
    
      
      
      <Routes>
        <Route path='/'element={ <Home/>}/> 
       <Route path='/fruit'element={ 
        
  <Fruit/>
        
      }/>   
       <Route path='/juice'element={ <Juice/>}/>   
       <Route path='/veg'element={ 
       
   <Veg/>
        
     
        }/>   
       <Route path='/snaks'element={<Snaks/>}/>
       <Route path='/sweet'element={<Sweet/>}/>
       <Route path='/vegfood'element={<Vegfood/>}/>
       <Route path='/nonveg' element ={<Nonveg/>}/>
       <Route path='/cartpage' element={
        <ProtectedRoute>
  <CartPage/>
        </ProtectedRoute>
      }/> 
       <Route path='/upload' element={<UploadForm/>}/> 
       <Route path='/test' element={<Testing/>}/>
       <Route path='/edit/:id' element={<Edit/>}/>
       <Route path='/form1' element={<Updateform1/>}/>
       <Route path='/form2' element={<Updateform2/>}/>
       <Route path='/register' element={<Register/>}/>
       <Route path='/login' element={<Login/>}/>
       <Route path='/validation' element={<Validation/>}/>
     
</Routes>



     </BrowserRouter>
   
    </div>
  );
}

export default App;
