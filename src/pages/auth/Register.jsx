import React, { useState, useCallback } from 'react';
import Eye from '../../Icons/Eye';
import Button from 'components/Button';
import Input from 'components/Input';
import Loader from 'components/Loader';

import { toast } from 'react-toastify';
import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import { updateUserEmail, updatePassword, register } from '../../features';

function Register() {
  const userData = useAppSelector((state) => state.userData);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [passwordConfirmationVisible, setPasswordConfirmationVisible] =
    React.useState(false);
  const [emailConfirmation, setEmailConfirmation] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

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

  const handleRegistration = useCallback(() => {
    if (!userData.email.includes('@')) {
      toast.error('Invalid email');
      return;
    }

    if (!emailConfirmation.includes('@')) {
      toast.error('Invalid email confirmation');
      return;
    }

    if (userData.email !== emailConfirmation) {
      toast.error('Emails do not match');
      return;
    }

    if (userData.password !== passwordConfirmation) {
      toast.error('Passwords do not match');
      return;
    }

    if (userData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    dispatch(register());
  }, [dispatch]);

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
        <div className='max-w-[1440px] mx-auto w-full px-4 pt-[5rem]  pb-15 md:py-[102px]'>
          <div className='max-w-[1000px] mx-auto text-black'>
            <div className=' flex flex-col md:flex-row md:items-center md:justify-between mb-5 md:mb-[50px]'>
              <h1 className='text-3xl md:text-4xl font-medium order-last md:order-first text-center md:text-start mt-8 md:mt-0'>
                Vyplň registračné údaje
              </h1>

              {/* <div className='  flex justify-end items-center gap-2'>
              <div className='block md:hidden w-full h-[1px] border border-gray-200'></div>
              <div className='flex justify-end items-center'>
                <div className='rounded-l-lg  bg-gray-50 text-sm md:text-xl px-4 py-2.5 font-normal'>
                  Krok
                </div>
                <div className='rounded-r-lg bg-gray-300 px-4 py-2.5 text-sm md:text-xl font-normal '>
                  <span className='text-gray-400'>1</span>
                  <span className='text-[#999]'>/1</span>
                </div>
              </div>
            </div> */}
            </div>
            <div className='grid md:grid-cols-2 gap-6'>
              <form>
                <Input
                  placeholder='E-mail'
                  type='email'
                  className=''
                  value={userData.email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                />
                <div className='relative'>
                  <Input
                    placeholder='Potvrdenie e-mailu'
                    type='email'
                    className=''
                    value={emailConfirmation}
                    onChange={(e) => setEmailConfirmation(e.target.value)}
                  />
                  <p className='text-sm bg-clip-text text-transparent bg-gradient-to-r from-indigo to-cyan absolute -bottom-1'>
                    Zaregistrujte sa a získajte zľavový kód (na email)
                  </p>
                </div>
                <div className='relative mt-4'>
                  <Input
                    placeholder='Heslo'
                    type={passwordVisible ? 'text' : 'password'}
                    value={userData.password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                  />
                  <div onClick={() => setPasswordVisible(!passwordVisible)}>
                    <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                  </div>
                </div>
                <div className='relative'>
                  <Input
                    placeholder='Potvrdenie hesla'
                    type={passwordConfirmationVisible ? 'text' : 'password'}
                    className='mb-4'
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                  />
                  <div
                    onClick={() =>
                      setPasswordConfirmationVisible(
                        !passwordConfirmationVisible
                      )
                    }
                  >
                    <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                  </div>
                </div>
                <div className='hidden md:flex items-center justify-center mt-15'>
                  <Button
                    // to='/dashboard'
                    type='submit'
                    color='gradient'
                    className=' !border-none !px-[59px]'
                    onClick={(e) => {
                      e.preventDefault();
                      handleRegistration();
                    }}
                  >
                    Pokračovať
                  </Button>
                </div>
              </form>
              <div className=''>
                <div className=' flex items-start gap-2  '>
                  <div class='flex items-center'>
                    <input
                      type='checkbox'
                      id='customCheckbox'
                      class='hidden-checkbox'
                    />
                    <label for='customCheckbox' class='styled-checkbox'></label>
                  </div>
                  <p className='text-sm  font-light'>
                    {' '}
                    Súhlasím so{' '}
                    <span className='underline'>
                      Všeobecnými podmienkami
                    </span>{' '}
                    používania, s ich obsahom som sa oboznámil/a a zaväzujem sa
                    ich dodržiavať. Zároveň potvrdzujem, že som bol/a riadne
                    informovaný/á, že udelením súhlasu so začatím poskytovania
                    služby QUICKSend pred uplynutím lehoty (14 dní) na
                    odstúpenie od zmluvy strácam právo na odstúpenie od zmluvy{' '}
                    <span className='font-semibold'>
                      a vyslovene súhlasím aby mi bola služba QuickSend
                      poskytnutá pred uplynutím lehoty (14 dní) na odstúpenie od
                      zmluvy.
                    </span>{' '}
                    Bol/a som takisto oboznámený/á s tým, že súčasťou objednávky
                    za službu QUICKSend je povinnosť zaplatiť cenu za službu.{' '}
                    <span className='font-semibold'>
                      Som si vedomý/-á, že úhradou prvej platby dochádza k
                      nastaveniu tzv. opakovanej platby.
                    </span>
                  </p>
                </div>

                <div className='md:mt-5 ml-[30px] font-light text-sm '>
                  <span>Beriem na vedomie </span>
                  <a
                    href='https://example.vercel.app/gdpr'
                    className='underline'
                  >
                    Informácie o spracovaní osobných údajov
                  </a>
                </div>
              </div>
              <div className='flex md:hidden items-center justify-center mt-15 sticky bottom-6  '>
                <Button
                  color='gradient'
                  to='/dashboard'
                  className=' !border-none !px-[59px] '
                >
                  Pokračovať
                </Button>
              </div>
              <div className='md:hidden sticky bottom-0 shadow-xl md:shadow-none'></div>
              <div className='md:hidden sticky bottom-0 shadow-xl md:shadow-none h-3 bg-white w-full'></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Register;
