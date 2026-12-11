import React from 'react'
import Event from './Pages/Event'
import Navbar from './Components/Navbar'
import Signup from './Pages/Signup'
import {BrowserRouter,Routes,Route,Link} from 'react-router'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import CreateEvent from './Pages/CreateEvent'

const App = () => {
  return (
   <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Event/>}/>
        <Route path="/Signup" element={<Signup/>}/>
         <Route path="/Login" element={<Login/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
           <Route path="/create" element={<CreateEvent/>}/>
       

        </Routes>
    </BrowserRouter>
   
  
   </>
  )
}

export default App
