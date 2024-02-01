import HomeIcon from '../Icons/HomeIcon'
import MojIcon from '../Icons/MojIcon'
import StatIcon from '../Icons/StatIcon'
import SupportIcon from '../Icons/SupportIcon'
import React from 'react'
import { Link , useLocation} from "react-router-dom"

function MobileMenu() {
    const location = useLocation();
    return (
     
            <div className=' fixed bottom-4 left-0 right-0 h-[70px] w-full md:hidden z-30  '>
                <div className='justify-evenly px-4 py-3 flex items-center  gap-6  bg-white rounded-[20px] w-full max-w-[90%] mx-auto   [box-shadow:0px_4px_15.9px_0px_rgba(0,_0,_0,_0.25)]   '>
                    <Link to='/dashboard' className='flex flex-col justify-center items-center gap-y-1'>
                        <HomeIcon active={location.pathname === '/dashboard'} />
                        <p className={`text-[10px] font-normal font-poppins ${location.pathname === '/dashboard' ? ' text-secondary':'text-gray-5'}`} >Domov</p>
                    </Link>
                    <Link to='/dashboard/profile' className='flex flex-col justify-center items-center gap-y-1'>
                        <MojIcon active={location.pathname === '/dashboard/profile'} />
                        <p className={`text-[10px] font-normal font-poppins ${location.pathname === '/dashboard/profile' ? ' text-secondary':'text-gray-5'}`}>Môj účet</p>
                    </Link>
                    <Link to='/dashboard/strategy'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="47" height="47" viewBox="0 0 47 47" fill="none">
                            <rect width="46.1387" height="46.14" rx="12" fill="url(#paint0_linear_989_127)" />
                            <path d="M31.1925 20.6971H24.8951V14.3995C24.8951 13.6267 24.2684 13 23.4957 13H22.0963C21.3235 13 20.6968 13.6267 20.6968 14.3995V20.6971H14.3994C13.6267 20.6971 13 21.3238 13 22.0965V23.496C13 24.2688 13.6267 24.8955 14.3994 24.8955H20.6968V31.1931C20.6968 31.9658 21.3235 32.5925 22.0963 32.5925H23.4957C24.2684 32.5925 24.8951 31.9658 24.8951 31.1931V24.8955H31.1925C31.9653 24.8955 32.592 24.2688 32.592 23.496V22.0965C32.592 21.3238 31.9653 20.6971 31.1925 20.6971Z" fill="white" />
                            <defs>
                                <linearGradient id="paint0_linear_989_127" x1="0" y1="23.07" x2="46.1387" y2="23.07" gradientUnits="userSpaceOnUse">
                                    <stop stop-color="#30E3EA" />
                                    <stop offset="0.0001" stop-color="#6722FF" />
                                    <stop offset="1" stop-color="#30E3EA" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </Link>
                    <Link to='/dashboard/analyze' className='flex flex-col justify-center items-center gap-y-1'>
                        <StatIcon active={location.pathname === '/dashboard/analyze'}/>
                        <p className={`text-[10px] font-normal font-poppins ${location.pathname === '/dashboard/analyze' ? ' text-secondary':'text-gray-5'}`}>Štatistika</p>
                    </Link>
                    <Link to='/dashboard/support' className='flex flex-col justify-center items-center gap-y-1'>
                        <SupportIcon active={location.pathname === '/dashboard/support'}/>
                        <p className={`text-[10px] font-normal font-poppins ${location.pathname === '/dashboard/support' ? ' text-secondary':'text-gray-5'}`}>Support</p>
                    </Link>
                </div>
            </div>
     
    )
}

export default MobileMenu