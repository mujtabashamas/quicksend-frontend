import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import 'react-modern-drawer/dist/index.css';
import Search from '../Icons/Search';
import Input from 'components/Input';
import AppleStore from '../Icons/AppleStore';
import GradientArrow from '../Icons/GradientArrow';
import { Link } from 'react-router-dom';
import Aside from 'components/Aside';
import NavBar from 'components/NavBar';
import MobileMenu from 'components/MobileMenu';
import MobileDrawer from 'components/MobileDrawer';
import { useMyContext } from 'context/index';
import { useLocation } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../store';
import { useNavigate } from 'react-router-dom';
import { checkToken } from '../features';

const DashboardLayout = ({ children }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const userData = useAppSelector((state) => state.userData);

  React.useEffect(() => {
    if (userData.user) {
      dispatch(checkToken());
    } else {
      navigate('/login');
    }
  }, [navigate]);

  React.useEffect(() => {
    console.log(userData);
  }, [userData]);

  const { pathname } = useLocation();

  const { state, setState } = useMyContext();

  // React.useEffect(() => {
  //   // if (state.dashboardLoading) {

  //   if (pathname === '/dashboard') {
  //     setTimeout(() => {
  //       setState({ dashboardLoading: false });
  //     }, 2000);
  //   } else {
  //     setState({ dashboardLoading: false });
  //   }
  //   // }
  // }, [pathname]);

  const navBarList = [
    {
      id: 1,
      label: 'Môj profil',
      to: '/dashboard/profile',
    },
    {
      id: 2,
      label: 'Moje predplatné',
      to: '/dashboard/predplatne',
    },
    {
      id: 3,
      label: 'Správa používateľov',
      to: '/dashboard/saprava',
    },
    {
      id: 99,
      label: 'Vytvoriť stratégiu',
      to: '/dashboard/create-email',
    },
    {
      id: 4,
      label: 'Moje emaily',
      to: '/dashboard/moje',
    },
    {
      id: 5,
      label: 'Dashboard',
      to: '/dashboard',
    },
    // {
    //   id: 37,
    //   label: 'Podpora',
    //   to: '/dashboard/support',
    // },
    {
      id: 6,
      label: 'Vytvoriť stratégiu',
      to: '/dashboard/strategy',
    },
    {
      id: 7,
      label: 'Analýza stretégií',
      to: '/dashboard/analyze',
    },
  ];
  // const activeRoute = links.find(route => route.to === location.pathname);
  const activeRoutes = navBarList.find((route) => route.to === pathname);

  return (
    <div className='grid grid-cols-1  min-h-screen'>
      <Aside />
      <div className=' lg:ml-[250px]  '>
        <main
          className={`flex-grow relative min-h-screen ${
            pathname === '/dashboard/analyze' ? 'overflow-hidden' : ''
          }`}
        >
          <NavBar />
          <div className='md:hidden sticky z-[999] top-0 bg-black  flex justify-between items-center p-5 '>
            <Link to='/dashboard'>
              <img
                src='/images/Logo.svg'
                alt='logo'
                className='w-[130px] md:h-[30px]'
              />
            </Link>
            <div onClick={toggleDrawer} className='flex items-center gap-2'>
              <p className='text-gray-90 text-xs font-normal'>FREE účet</p>
              <img src='/images/Avatar.png' />
              <div className={`${isOpen && 'rotate-180'}`}>
                <GradientArrow />
              </div>
            </div>
          </div>
          {!isOpen && (
            <div className='md:hidden h-1 bg-gradient-to-r from-indigo to-cyan w-full'></div>
          )}
          <div className='px-[1.5rem] md:px-[3.5rem] pb-[100px] md:pb-[1.5rem]  pt-7 md:pt-[2.5rem] mt-4 h-full'>
            <div className='md:hidden block relative'>
              <Input
                className='!mb-0 py-3 px-4 rounded-lg text-base w-full !bg-gray-40 !border-none !placeholder:text-gray-90'
                placeholder='Hľadať klienta . . .'
              />
              <div
                className='absolute right-2 top-[50%] translate-y-[-50%] bg-gray-40 px-1'
                style={{
                  minWidth: '24px',
                  minHeight: '24px' /* Adjust size as needed */,
                }}
              >
                <Search className='z-10 w-6 h-6' />
              </div>
            </div>

            <h1 className='font-poppins  md:hidden block text-2xl font-semibold mt-6 '>
              {/* {activeRoutes?.label} */}
            </h1>

            <Outlet />
          </div>
          <div
            className={`   w-full p-4 px-[3.5rem] bg-white  mt-auto  ${
              pathname !== '/dashboard' ? 'absolute bottom-0 right-0' : ''
            } `}
          >
            <div className='hidden md:flex items-end justify-end gap-7.5'>
              <img src='/images/android.svg' alt='' />
              <AppleStore />
            </div>
          </div>
        </main>
      </div>
      <MobileMenu />
      <MobileDrawer isOpen={isOpen} toggleDrawer={toggleDrawer} />
    </div>
  );
};

export default DashboardLayout;
