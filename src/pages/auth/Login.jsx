import Button from 'components/Button';
import Authentication from '../../Icons/Authentication';
import Intel from '../../Icons/Intel';
import Phone from '../../Icons/Phone';
import System from '../../Icons/System';
import React, { useState, useCallback } from 'react';
import Input from 'components/Input';
import Lock from '../../Icons/Lock';
import Eye from '../../Icons/Eye';
import Loader from 'components/Loader';

import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import { updateUserEmail, updatePassword, login } from '../../features';

const Login = () => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);

  const userData = useAppSelector((state) => state.userData);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleEmailChange = useCallback(
    (value) => dispatch(updateUserEmail(value)),
    [dispatch]
  );

  const handlePasswordChange = useCallback(
    (value) => dispatch(updatePassword(value)),
    [dispatch]
  );

  const handleLogin = useCallback(() => dispatch(login()), [dispatch]);

  React.useEffect(() => {
    if (userData.isAuthenticated) {
      navigate('/dashboard');
    }
  }, [userData.isAuthenticated, navigate]);

  return (
    <>
      {userData.loading ? (
        <Loader />
      ) : (
        <div className='max-w-[1440px] mx-auto w-full pb-8 pt-[5rem] md:py-[102px]'>
          <div className='max-w-[1000px] mx-auto text-black'>
            <div className='grid md:grid-cols-2'>
              <div className='bg-gray-50 md:bg-white order-last md:order-first  px-4  pb-[53px] md:pb-0 pt-8 md:pt-0 mt-11 md:mt-0'>
                <h1 className='mb-6 text-4xl font-medium text-center md:text-start'>
                  Registrácia
                </h1>
                <div className='md:border md:border-r-gray-200 md:border-y-0 md:border-l-0 md:pr-[62px]'>
                  <div className='text-base font-light mb-5 md:mb-9 flex items-center gap-6'>
                    <System className='w-14 h-14' />
                    Získate prístup do systému, ktorý vám pomôže tvoriť
                    strategický email marketing
                  </div>
                  <div className='text-base font-light mb-5 md:mb-9 flex items-center gap-6'>
                    <Phone />K dispozícii aj mobilná aplikácia Google Play a App
                    Store
                  </div>
                  <div className='text-base font-light mb-5 md:mb-9 flex items-center gap-6'>
                    <Intel />
                    Systém podporujúci (AI) umelú inteligenciu
                  </div>
                  <div className='text-base font-light mb-12 md:mb-9 flex items-center gap-6'>
                    <Authentication />
                    Uživateľsky veľmi jednuduché rozhranie
                  </div>
                  <div className='bg-green-100 rounded-[10px] md:ml-[57px] mb-5 '>
                    <h2 className='text-green-200 px-7 py-4 text-base text-center font-medium'>
                      Registrácia je veľmi jednoduchá a nezaberie vám viac ako
                      jednu minútu.
                    </h2>
                  </div>
                  <div className='md:ml-[57px]'>
                    <Button
                      color='gradient'
                      to='/register'
                      className='w-full border-none px-4 py-2.5 text-[10px] md:text-base font-medium rounded-md'
                    >
                      Registrovať
                    </Button>
                  </div>
                </div>
              </div>
              <div className='md:pl-12 px-4 '>
                <h1 className='mb-4 text-4xl font-medium text-center md:text-start'>
                  Prihlásenie
                </h1>

                <form>
                  <fieldset className='rounded-xl p-6 border border-gray-200'>
                    <legend className='text-sm font-normal px-2'>
                      Máte účet priamo na QuickSend
                    </legend>
                    <Input
                      placeholder='E-mail'
                      type='email'
                      className=' pr-10'
                      value={userData.email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                    />
                    <div className='relative'>
                      <Input
                        placeholder='Heslo'
                        type={passwordVisible ? 'text' : 'password'}
                        value={userData.password}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                      />
                      <div
                        onClick={() => {
                          setPasswordVisible(!passwordVisible);
                        }}
                      >
                        <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                      </div>
                    </div>

                    <div className='mb-5 '>
                      <div class='flex items-center'>
                        <input
                          type='checkbox'
                          id='customCheckbox'
                          class='hidden-checkbox'
                        />
                        <label
                          for='customCheckbox'
                          class='styled-checkbox'
                        ></label>
                        <label
                          for='customCheckbox'
                          class='ml-2 text-sm font-light flex items-center gap-2 cursor-pointer'
                        >
                          {' '}
                          Zapamätaj si ma
                        </label>
                      </div>
                    </div>
                    <Button
                      color='gradient'
                      // to='/dashboard'
                      type='submit'
                      className='w-full !border-none'
                      onClick={(e) => {
                        e.preventDefault();
                        handleLogin();
                      }}
                    >
                      Prihlásiť
                    </Button>
                    <a
                      href='/forget-password'
                      className='mt-4 flex justify-center md:justify-end items-center text-xs font-normal gap-2 text-gray-400'
                    >
                      <Lock />
                      Zabudnuté heslo?
                    </a>
                    {/* <div className='block md:hidden text-base font-normal underline mt-3 text-center'>
                  Nová registrácia
                </div> */}
                  </fieldset>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
