import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './Home/MainLayout'
import { ServicesPage } from '../../Pages/ServicesPage/ServicesPage'

const Services = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
        <Route  path='/services' element={<ServicesPage/>} />

        </Route>
      </Routes>
    </>
  )
}

export  {Services}
