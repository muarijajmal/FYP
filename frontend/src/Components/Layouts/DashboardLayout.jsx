import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { EmpLayout } from '../Dashboard_Components/EmpolyeeDashboard/EmployeeLayout/EmpLayout'
import { SellerLayout } from '../Dashboard_Components/SellerDashboard/SellerLayout'
import { ClientDashboard } from '../../Pages/Dashboards/ClientPages/ClientDashboard'

const DashboardLayout = () => {
  return (
    <>
    <Routes>

        <Route path='/client' element={<ClientDashboard/>} />
        <Route path='/employee/dashboard' element={<EmpLayout/>}/>
        <Route path='/seller/dashboard' element={<SellerLayout/>} />
        {/* <Route path='/admin/dashboard' element={} /> */}
    </Routes>
      
    </>
  )
}

export  {DashboardLayout}
