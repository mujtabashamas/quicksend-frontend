import React, { useCallback } from 'react'
import Dashboard from '../Icons/Dashboard';
import Add from '../Icons/Add';
import Analyze from '../Icons/Analyze';
import Settings from '../Icons/Settings';
import Exit from '../Icons/Exit';
import { Link, useLocation } from "react-router-dom"
import { useAppSelector, useAppDispatch } from '../store';
import { logoutUser } from '../features/userSlice';


function Aside() {
  const location = useLocation();
  const links = [
    {
      id: 1,
      label: 'Dashboard',
      icon: Dashboard,
      to: '/dashboard',
    },
    {
      id: 2,
      label: 'Vytvoriť stratégiu',
      icon: Add,
      to: '/dashboard/strategy',
    },
    {
      id: 3,
      label: 'Analýza stretégií',
      icon: Analyze,
      to: '/dashboard/analyze',
    },
    // {
    //   id: 4,
    //   label: 'Podpora',
    //   icon: Settings,
    //   to: '/dashboard/support',
    // },
    // {
    //   id: 5,
    //   label: 'Odhlásiť sa',
    //   icon: Exit,
    //   to: '/',
    // },
  ]
  const dispatch = useAppDispatch();

  const handleLogout = useCallback(() => dispatch(logoutUser()), [dispatch]);

  return (


    <aside className="bg-gray-600 text-white w-full max-w-[250px] px-7 py-8 hidden lg:flex flex-col z-[99] fixed left-0 h-full">
      <div className='mb-[68px]'>
        <Link to='/dashboard'>
          <img src='/images/Logo.svg' alt='logo' className='md:w-[169px] md:h-[37px]' />
        </Link>
      </div>
      <div className='flex flex-col space-y-6 flex-grow sticky top-0 '>
        {links.map((item) => (
          <div key={item.id}>
            <Link to={item.to} className={`flex group gap-5 items-center px-3 py-2 hover:bg-white hover:text-black rounded-[10px] ${location.pathname === item.to ? 'text-black bg-white' : ''}`}>
              <item.icon active={location.pathname === item.to} />
              {item.label}
            </Link>
          </div>
        ))}
      </div>
      <div className='flex flex-col justify-end space-y-8 sticky bottom-4'>
        <Link to='/dashboard/support' className={`flex group gap-5 items-center px-3 py-2 hover:bg-white hover:text-black rounded-[10px] ${location.pathname === '/dashboard/support' ? 'text-black bg-white' : ''}`}>
          <Settings active={location.pathname === '/dashboard/support'} />
          Podpora
        </Link>
        <div onClick={()=>handleLogout()}  className={`flex cursor-pointer group gap-5 items-center px-3 py-2 hover:bg-white hover:text-black rounded-[10px] ${location.pathname === '/' ? 'text-black bg-white' : ''}`}>
          <Exit active={location.pathname === '/'} />
          Odhlásiť sa
        </div>
      </div>
    </aside>

  )
}

export default Aside