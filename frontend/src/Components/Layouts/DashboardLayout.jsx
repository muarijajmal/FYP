import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { ClientLayout } from '../Dashboard_Components/ClientDashboard/ClientLayout'
import { EmpLayout } from '../Dashboard_Components/EmpolyeeDashboard/EmployeeLayout/EmpLayout'
import { SellerLayout } from '../Dashboard_Components/SellerDashboard/SellerLayout'

const DashboardLayout = () => {
  return (
    <>
    <Routes>
        <Route path='/client/dashboard' element={<ClientLayout/>}/>
        <Route path='/employee/dashboard' element={<EmpLayout/>}/>
        <Route path='/seller/dashboard' element={<SellerLayout/>} />
        {/* <Route path='/admin/dashboard' element={} /> */}
    </Routes>
      
    </>
  )
}

export  {DashboardLayout}
