import React from 'react'
import { useEffect,useState } from 'react'
import {BrowserRouter,Routes,Route,Link} from 'react-router'
import AllEmployee from './pages/AllEmployee'
import SingleEmp from './pages/SingleEmp'

const App = () => {
 

 

 
 
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<AllEmployee/>} />
       <Route path='/SingleEmp/:id' element={<SingleEmp/>} />
      
    </Routes>
    </BrowserRouter>
  )
}

export default App
