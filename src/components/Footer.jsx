import Instagram from '../Icons/Instagram'
import Facebook from '../Icons/Facebook'
import React from 'react'
import Android from '../Icons/Android'
import MasterCard from '../Icons/MasterCard'
import Visa from '../Icons/Visa'
import AppleStore from '../Icons/AppleStore'

function Footer() {
  return (
    <div className=' bg-gray-600'>

    <div className=' px-5 pt-5 md:px-10 md:pt-10 text-white max-w-[1440px] w-full mx-auto md:h-[265px]'>
      <div className='px-10 py-6 gap-y-3 md:gap-7.5 md:border md:border-x-0 md:border-t-0 md:border-b-white/20'>
        <div className='flex flex-col md:flex-row items-center justify-between md:py-3.5'>
          <div className='hidden md:flex flex-wrap items-center gap-x-6 gap-y-3 md:gap-7.5 font-light'>
            <p className='text-gray-60'>© 2024 QuickSend</p>
            <a href='/'>Často kladené otázky</a>
            <a href='/about-services'>O službe</a>
            <a href='/'>Všeobecné obchodné podmienky</a>
            <a href='/gdpr'>GDPR</a>
            <a href='/public-contract'>Kontaktný formulár</a>
          </div>
          <div className='md:hidden'>
          <p className='text-gray-60'>© 2024 QuickSend</p>
          </div>
          <div className='flex items-center gap-2 mt-2.5 mb-6 md:my-0'>
            <a href='/'>
              <Facebook />
            </a>
            <a href='/'>
              <Instagram />
            </a>
          </div>
          <div className='flex md:hidden flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-7.5 font-light'>
          <a href='/'>Často kladené otázky</a>
            <a href='/about-services'>O službe</a>
            <a href='/'>Všeobecné obchodné podmienky</a>
            <a href='/gdpr'>GDPR</a>
            <a href='/public-contract'>Kontaktný formulár</a>
          </div>
        </div>
      </div>


      <div className='flex flex-col md:flex-row  items-center justify-between gap-5 md:gap-0 px-10 py-6'>
        <div className='flex items-center gap-7.5'>
          <Android />
          <AppleStore />
        </div>
        <div className='flex items-center gap-2'>
          <MasterCard />
          <Visa />
        </div>
      </div>
    </div>
    </div>

  )
}

export default Footer