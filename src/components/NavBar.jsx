import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import ArrowDown from '../Icons/ArrowDown';
import Search from '../Icons/Search';
import Input from 'components/Input';
import Dropdown from './Dropdown';
import Dashboard from '../Icons/Dashboard';
import Add from '../Icons/Add';
import Analyze from '../Icons/Analyze';
import { useLocation } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../store';
import { updateStrategyTitle } from '../features/userSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { logoutUser } from '../features';

function NavBar() {
  const location = useLocation();
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleLogout = useCallback(() => dispatch(logoutUser()), [dispatch]);
  const [strategyTitle, setStrategyTitle] = React.useState('Upraviť stratégiu');

  React.useEffect(() => {
    if (!userData.user) {
      navigate('/login');
    }
  }, [userData.user]);

  React.useEffect(() => {
      console.log('Hello', userData?.strategyTitle);
      setStrategyTitle(userData?.strategyTitle);
  }, [userData?.strategyTitle]);

  const language = [
    { id: 1, name: 'Slovenčina ' },
    { id: 2, name: 'Čeština ' },
    { id: 3, name: 'Angličtina ' },
  ];

  const { strategyId, emailId } = useParams();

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
      id: 37,
      label: 'Podpora',
      to: '/dashboard/support',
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
    {
      id: 8,
      label: strategyTitle,
      to: `/dashboard/strategy/${strategyId}`,
    },
    {
      id: 9,
      label: 'Vytvoriť e-mail',
      to: `/dashboard/${strategyId}/create-email`,
    },
    {
      id: 10,
      label: 'Upraviť e-mail',
      to: `/dashboard/${strategyId}/create-email/${emailId}`,
    },
  ];
  // const activeRoute = links.find(route => route.to === location.pathname);
  const activeRoutes = navBarList.find(
    (route) => route.to === location.pathname
  );

  if (activeRoutes?.to !== `/dashboard/strategy/${strategyId}`) {
    dispatch(updateStrategyTitle(''));
  }

  return (
    <nav
      className=' pt-[0.35rem] pb-1 px-10 w-full hidden md:flex flex-grow justify-between items-center bg-white  z-[999] top-0 sticky'
      style={{
        boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
      }}
    >
      {/* <h1 className='font-poppins  hidden md:block text-2xl font-semibold '>{activeRoute ?.label}</h1> */}
      <h1 className='font-poppins  hidden md:block text-2xl font-semibold '>
        {activeRoutes?.label}
      </h1>

      <div className='flex gap-4 items-center'>
        <Dropdown className='!border-none !w-[130px]' array={language} />
        <div className='relative w-[255px]  mr-[62px]'>
          <Input
            className=' !mb-0  py-3 px-4 rounded-lg text-xs w-full !bg-gray-40 !border-none !placeholder:text-gray-90'
            placeholder='Hľadať klienta . . .'
          />
          <div className='absolute right-2 top-[50%] translate-y-[-50%] bg-gray-40 px-1 '>
            <Search />
          </div>
        </div>
        <div className='group inline-block relative cursor-pointer'>
          <div className='flex items-center gap-2'>
            <div className='flex items-center gap-4'>
              <div className='flex flex-col items-end'>
                <h1 className='text-sm font-semibold text-gray-500'>
                  {/* Jane Example */}
                  {
                    (userData?.user?.firstName || userData?.user?.lastName) ? `${userData?.user?.firstName} ${userData?.user?.lastName}` : 'User'
                  }
                </h1>
                <p className='text-gray-90 text-xs font-normal'>FREE účet</p>
              </div>
              <img src='/images/Avatar.png' />
            </div>
            <ArrowDown />
          </div>

          <div className='bg-transparent pt-2 absolute hidden group-hover:block'>
            <ul className=' rounded-lg py-3.5 px-2 top-8 right-0 space-y-1 shadow-lg bg-white z-[9999999] w-[200px]'>
              <li>
                <Link
                
                  to='/dashboard/profile'
                  className={`text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-[#EEE] font-normal text-gray-80 whitespace-no-wrap block w-full  ${location.pathname === "/dashboard/profile" && "bg-[#EEE]"} `}
                >
                  Môj profil
                </Link>
              </li>
              <li>
                <Link
                  to='/dashboard/predplatne'
                  className={`text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-[#EEE] font-normal text-gray-80 whitespace-no-wrap block w-full  ${location.pathname === "/dashboard/predplatne" && "bg-[#EEE]"} `}
                >
                  Moje predplatné
                </Link>
              </li>
              <li>
                <Link
                  to='/dashboard/saprava'
                  className={`text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-[#EEE] font-normal text-gray-80 whitespace-no-wrap block w-full  ${location.pathname === "/dashboard/saprava" && "bg-[#EEE]"} `}
                >
                  Správa používateľov
                </Link>
              </li>
              <li>
                <Link
                  to='/dashboard/moje'
                  className={`text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-[#EEE] font-normal text-gray-80 whitespace-no-wrap block w-full  ${location.pathname === "/dashboard/moje" && "bg-[#EEE]"} `}
                >
                  Moje emaily
                </Link>
              </li>
              <li>
                <div
                  onClick={handleLogout}
                  className='text-[15px] rounded-lg py-1.5 px-2.5 hover:bg-[#EEE] font-normal text-gray-80 whitespace-no-wrap block w-full  '
                >
                  Odhlásiť
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
