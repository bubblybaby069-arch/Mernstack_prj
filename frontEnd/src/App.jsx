import { AiOutlineUserAdd } from "react-icons/ai"; 
import './App.css';
import Navbar from "./components/Navbar";
import { Route, Routes } 
from "react-router-dom";
import Home from "./pages/Home";

import Service from "./pages/Service";
import Contact from "./pages/Contact";
import About from "./pages/About";
import UseState from "./pages/useState";
import Register from "./pages/Register";
import Login from "./pages/Login";


const App = () => {
  return (
    <div>
      {/*import navbar*/}
      <Navbar/>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/about'element={<About/>}/>
        <Route path='/services'element={<Service/>}/>
        <Route path='/contact'element={<Contact/>}/>
        <Route path='/usestate'element={<UseState/>}/>
        <Route path='/login'element={<Login/>}/>
        <Route path='/register'element={<Register/>}/>
        
        


      </Routes>
      
      
      
    </div>
  )
}

export default App