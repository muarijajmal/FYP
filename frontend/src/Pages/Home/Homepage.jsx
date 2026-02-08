import React from 'react'
import { Navbar } from '../../Components/Navbar/Navbar'
import { Frontpage } from '../../Components/Frontpage/Frontpage'
import { Needportion } from '../../Components/Needpage/Needportion'
import { Serviceportion } from '../../Components/Servicesportion/Serviceportion/Serviceportion'
import { Contact } from '../../Components/Contactportion/Contact'

const Homepage = () => {
  return (
    <>
      <Navbar/>
      <Frontpage/>
      <Needportion/>
      <Serviceportion/>
      <Contact/>
    </>
  )
}

export  {Homepage}
