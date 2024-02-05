import Button from 'components/Button';
import Input from 'components/Input';
import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from 'components/Loader';
import { toast } from 'react-toastify';

import { useAppSelector, useAppDispatch } from '../../store';
import { forgetPassword } from '../../features';

function ForgetPassword() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');

  const handleForgetPassword = (e) => {
    e.preventDefault();
    if (userData.loading) return;

    if (email === '') {
      toast.error('Email cannot be empty');
      return;
    }
    dispatch(forgetPassword({ email }));
  };

  return (
    <>
      <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
        <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12 my-8 md:my-0'>
          <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>
            Zabudnuté heslo?
          </h1>
          <p className='text-base md:text-lg font-normal mb-3.5'>
            Zadajte email, ktorý ste uviedli pri registrácii. Na tento email Vám
            bude odoslaný verifikačný kód.
          </p>
          <Input
            placeholder='E-mail'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button
            className='bg-gradient-to-r from-indigo to-cyan text-white w-full'
            onClick={(e) => {
              e.preventDefault();
              handleForgetPassword(e);
            }}
          >
            <span className='flex flex-row justify-center gap-2'>
              {userData.loading && (
                <svg
                  width='20'
                  height='20'
                  fill='currentColor'
                  className='animate-spin'
                  viewBox='0 0 1792 1792'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path d='M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z'></path>
                </svg>
              )}
              Odoslať
            </span>
          </Button>
          <p className='mt-5 text-sm font-light text-gray-20'>
            Pamätáte si svoje heslo?{' '}
            <Link
              to='/login'
              className='bg-gradient-to-r font-bold from-cyan to-indigo bg-clip-text text-transparent'
            >
              Prihlásiť sa
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default ForgetPassword;
