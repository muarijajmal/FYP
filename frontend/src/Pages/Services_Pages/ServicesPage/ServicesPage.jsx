import React from 'react'
import "./ServicesPage.css"
import { ServiceHero } from '../../../Components/Servicesportion/ServiceHomePage_Components/ServiceHeroSection/ServiceHero'
import { ServicesOverview } from '../../../Components/Servicesportion/ServiceHomePage_Components/ServicesOverviewSection/ServicesOverview'
import { ServiceProcess } from '../../../Components/Servicesportion/ServiceHomePage_Components/ServiceProcessSection/ServiceProcess'
import { WhyChooseUs } from '../../../Components/Servicesportion/ServiceHomePage_Components/WhyChooseUsSection/WhyChooseUs'
import { ServiceCallToAction } from '../../../Components/Servicesportion/ServiceHomePage_Components/CallToActionSection/ServiceCallToAction'

const ServicesPage = () => {
  return (
    <>
      <ServiceHero/>
      <ServicesOverview/>
      <ServiceProcess/>
      <WhyChooseUs/>
      <ServiceCallToAction/>
    </>
  )
}

export  {ServicesPage}
