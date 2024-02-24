import React, { useCallback } from 'react'
import { Link } from "react-router-dom"
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import Dropdown from './Dropdown';
import Android from '../Icons/Android';
import AppleStore from 'Icons/AppleStore';
import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store';
import { logoutUser } from '../features';

function MobileDrawer({ isOpen, toggleDrawer }) {
  const language = [
    { id: 1, name: 'Slovenčina ' },
    { id: 2, name: 'Čeština ' },
    { id: 3, name: 'Angličtina ' },
  ]

  const navigate = useNavigate();

  // function handleScroll() {
  //   setScroll(true)
  //   toggleDrawer()
  // }
  const dispatch = useAppDispatch();
  const handleLogout = useCallback(() => dispatch(logoutUser()), [dispatch]);
  
  // function logout() {
  //   toggleDrawer();
  //   setTimeout(() => {
  //     navigate('/login');
  //   }, 0);
  // }
  return (

    <Drawer
      overlayOpacity={0}
      lockBackgroundScroll={true}
      open={isOpen}
      onClose={toggleDrawer}
      direction='top'
      className='bla bla bla !w-full !h-[210px] !rounded-b-lg !border-[3px] !border-black !border-x-0 !border-t-0  !mt-20 !bg-gradient-to-r !from-indigo !to-cyan !text-white py-5 px-3.5 !shadow-lg '
    >
      <div className=' grid grid-cols-2 gap-3'>
        <div>

          <Link to='/dashboard/profile'
            className='text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-black font-normal text-white whitespace-no-wrap block w-full  '>Môj profil</Link>

          <Link to='/dashboard/predplatne'
            className='text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-black font-normal text-white whitespace-no-wrap block w-full  '>Moje predplatné</Link>

          <Link to='/dashboard/saprava'
            className='text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-black font-normal text-white whitespace-no-wrap block w-full  '>Správa používateľov</Link>

          <Link to='/dashboard/moje'
            className='text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-black font-normal text-white whitespace-no-wrap block w-full  '>Moje emaily</Link>

          <div
            onClick={()=>handleLogout()}
            className='text-[15px] cursor-pointer rounded-lg py-1.5 px-2.5 hover:bg-black font-normal text-white whitespace-no-wrap block w-full  '>Odhlásiť</div>
        </div>
        <div className='flex flex-col items-center justify-between gap-[80px]'>

          <Dropdown className='!border-none !w-[120px]' drawer={true} array={language} />


          <div className='flex items-end justify-end gap-2'>
            <Android className='w-[88px] h-[26px]' />
            <AppleStore className='w-[88px] h-[26px]' />
          </div>
        </div>
      </div>
    </Drawer>

  )
}

export default MobileDrawer