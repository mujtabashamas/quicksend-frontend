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
import { login } from '../../features';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string().email('Nesprávny email').required('Vyžaduje sa email'),
  password: Yup.string().required('Heslo je povinné'),
});

const Login = () => {
  const [loginError, setLoginError] = useState('');
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: async (values, actions) => {
      const { email, password } = values;
      if (userData.loading) return;

      const res = await dispatch(login({ email, password }));
      if (res?.payload) {
        setLoginError('Nesprávne prihlasovacie údaje, prosím skúste znova');
      }
    },
    validationSchema: validationSchema,
  });

  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const userData = useAppSelector((state) => state.userData);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   if (userData.loading) return;

  //   if (email === '') {
  //     toast.error('Email cannot be empty');
  //     return;
  //   }

  //   if (password === '') {
  //     toast.error('Password cannot be empty');
  //     return;
  //   }

  //   dispatch(login({ email, password }));
  // };

  React.useEffect(() => {
    if (userData.isAuthenticated) {
      navigate('/dashboard');
    }
  }, [userData.isAuthenticated, navigate]);

  return (
    <>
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

              <form onSubmit={handleSubmit}>
                <fieldset className='rounded-xl p-6 border border-gray-200'>
                  <legend className='text-sm font-normal px-2'>
                    Máte účet priamo na QuickSend
                  </legend>
                  {loginError &&
                    <div id="alert-2" className="flex items-center p-4 mb-4 text-red rounded-lg bg-red/10" role="alert">
                      <svg className="flex-shrink-0 w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                      </svg>
                      <div className="ms-3 text-sm font-medium">
                        {loginError}
                      </div>
                      <button type="button" className="ms-auto -mx-1.5 -my-1.5 text-red rounded-lg focus:ring-2 focus:ring-red/40 p-1.5 hover:bg-red/10 inline-flex items-center justify-center h-8 w-8" onClick={(e) => setLoginError('')}>
                        <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                        </svg>
                      </button>
                    </div>
                  }
                  <Input
                    placeholder='E-mail'
                    type='email'
                    className={errors.email && touched.email ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                    name='email'
                    id='email'
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    errors={errors.email}
                    touched={touched.email}
                  />
                  <div className='relative'>
                    <Input
                      placeholder='Heslo'
                      type={passwordVisible ? 'text' : 'password'}
                      className={errors.password && touched.password ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                      name='password'
                      id='password'
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      errors={errors.password}
                      touched={touched.password}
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
                    <div className='flex items-center'>
                      <input
                        type='checkbox'
                        id='customCheckbox'
                        className='hidden-checkbox'
                      />
                      <label
                        htmlFor='customCheckbox'
                        className='styled-checkbox'
                      ></label>
                      <label
                        htmlFor='customCheckbox'
                        className='ml-2 text-sm font-light flex items-center gap-2 cursor-pointer'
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
                    disabled={isSubmitting}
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
                      Prihlásiť
                    </span>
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
    </>
  );
};

export default Login;
