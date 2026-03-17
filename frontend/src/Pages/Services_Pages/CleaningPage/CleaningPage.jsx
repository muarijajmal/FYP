import React from 'react'
import { CleaningHero } from '../../../Components/Servicesportion/Cleaning/CleaningPage_Components/CleaningHeroSection/CleaningHero'
import { CleaningCategories } from '../../../Components/Servicesportion/Cleaning/CleaningPage_Components/CleaningCategories/CleaningCategories'
import { TopProviders } from '../../../Components/Servicesportion/Cleaning/CleaningPage_Components/TopProvidersSection/TopProviders'
import { CleaningWhyChooseUs } from '../../../Components/Servicesportion/Cleaning/CleaningPage_Components/WhyChooseUsSection/CleaningWhyChooseUs'

const CleaningPage = () => {
  return (
    <>
      <CleaningHero/>
      <CleaningCategories/>
      <TopProviders/>
      <CleaningWhyChooseUs/>

    </>
  )
}

export  {CleaningPage}
