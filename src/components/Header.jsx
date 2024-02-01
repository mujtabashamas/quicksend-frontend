import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';
import AddUser from '../Icons/AddUser';
import User from '../Icons/User';

function Header() {
  const location = useLocation();
  const isRegisterPage = location.pathname === '/register';

  return (
    <div className='bg-black sticky top-0 w-full z-50'>
      <div className='max-w-[1440px] w-full mx-auto h-[70px] py-4.5 px-5 md:px-12 flex justify-between items-center text-white'>
        <Link to="/">
          <img src='/images/Logo.svg' alt='logo' className='w-[140px] h-[35px] md:w-[170px] md:h-[39px]' />
        </Link>
        <div className='hidden md:flex items-center gap-4'>
          <Button color='gradient' to='/register'
            className='!border-none !text-[10px] md:!text-base '>
            <span className='flex items-center gap-1 z-[10]'>
              <span className='hidden md:block'>
                <AddUser />
              </span>
              Vyskúšať 14 dní zadarmo
            </span>
          </Button>
          <Button to='/login'
            className='flex items-center gap-1  hover:bg-white hover:text-black !text-[10px] md:!text-base group border-[1px] border-solid border-white'>
            <span className='flex items-center gap-1'>
              <span className='hidden md:block'>
                <User />
              </span>
              Prihlásenie
            </span>
          </Button>
        </div>
        <div className='flex md:hidden items-center gap-4'>
          {isRegisterPage ? (
            <Button to='/login' className='   hover:bg-white hover:text-black items-center gap-1 !px-2.5 !py-2 !text-sm md:!text-base group border-[1px] border-solid border-white'>
              <div className='hidden md:block'>
                <User />
              </div>
              Prihlásenie
            </Button>
          ) : (
            <Button to='/register' color='gradient' className='!px-2.5 !py-2 !border-none !text-xs md:!text-base flex items-center gap-1'>
              <div className='hidden md:block z-[10]'>
                <AddUser />
              </div>
              Vyskúšať 14 dní zadarmo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
