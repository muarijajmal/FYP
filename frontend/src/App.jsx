import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Navbar } from './Navbar/Navbar'
import { Jobform } from './Jobportion/Jobform/Jobform'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navbar/>}/>
        {/* <Route path='/' element={<Jobform/>} /> */}
        
      
      </Routes>
    </>
  )
}

export  {App}
