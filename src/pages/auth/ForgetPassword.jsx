import Button from 'components/Button';
import Input from 'components/Input';
import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import Loader from 'components/Loader';

import { useAppSelector, useAppDispatch } from '../../store';
import { updateUserEmail, forgetPassword } from '../../features';

function ForgetPassword() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();

  const handleEmailChange = useCallback(
    (value) => dispatch(updateUserEmail(value)),
    [dispatch]
  );

  const handleForgetPassword = useCallback(
    () => dispatch(forgetPassword()),
    [dispatch]
  );

  return (
    <>
      {userData.loading ? (
        <Loader />
      ) : (
        <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
          <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12 my-8 md:my-0'>
            <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>
              Zabudnuté heslo?
            </h1>
            <p className='text-base md:text-lg font-normal mb-3.5'>
              Zadajte email, ktorý ste uviedli pri registrácii. Na tento email
              Vám bude odoslaný verifikačný kód.
            </p>
            <Input
              placeholder='E-mail'
              value={userData.email}
              onChange={(e) => handleEmailChange(e.target.value)}
            />
            <Button
              className='bg-gradient-to-r from-indigo to-cyan text-white w-full'
              onClick={(e) => {
                e.preventDefault();
                handleForgetPassword();
              }}
            >
              Odoslať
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
      )}
    </>
  );
}

export default ForgetPassword;
