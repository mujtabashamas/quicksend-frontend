import React, { useState } from 'react';
import Eye from '../../Icons/Eye';
import Button from 'components/Button';
import Input from 'components/Input';
import Loader from 'components/Loader';

import { toast } from 'react-toastify';
import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import { register } from '../../features';

import { useFormik } from 'formik';
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string().email('Tento e-mail je neplatný').required('Vyžaduje sa email'),
  confirmationEmail: Yup.string()
    .email('Tento e-mail je neplatný')
    .required('Vyžaduje sa potvrdenie e-mailom')
    .oneOf([Yup.ref('email'), null], 'Email sa nezhoduje'),
  password: Yup.string().required('Vyžaduje sa heslo').min(6, 'Heslo musí obsahovať najmenej 6 znakov'),
  confirmationPassword: Yup.string()
    .required('Vyžaduje sa potvrdenie hesla')
    .oneOf([Yup.ref('password'), null], 'Heslo sa nezhoduje'),
  agreement: Yup.boolean().oneOf([true], 'Musíte prijať Zmluvné podmienky'),
});

function Register() {
  const [registerError, setRegisterError] = useState('');
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormik({
    initialValues: {
      email: '',
      confirmationEmail: '',
      password: '',
      confirmationPassword: '',
      agreement: false,
    },
    onSubmit: async (values, actions) => {
      const { email, password } = values;
      if (userData.loading) return;

      const res = await dispatch(register({ email, password }));
      if (res?.payload) {
        setRegisterError(res.payload);
      }
    },
    validationSchema: validationSchema,
  });

  const userData = useAppSelector((state) => state.userData);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [passwordConfirmationVisible, setPasswordConfirmationVisible] =
    React.useState(false);

  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  // const [emailConfirmation, setEmailConfirmation] = useState('');
  // const [passwordConfirmation, setPasswordConfirmation] = useState('');
  // const [agreement, setAgreement] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // const handleRegistration = (e) => {
  //   e.preventDefault();
  //   if (userData.loading) return;
  //   if (
  //     email === '' ||
  //     password === '' ||
  //     emailConfirmation === '' ||
  //     passwordConfirmation === ''
  //   ) {
  //     toast.error('Please fill in all fields');
  //     return;
  //   }

  //   if (email !== emailConfirmation) {
  //     toast.error('Emails do not match');
  //     return;
  //   }

  //   if (password !== passwordConfirmation) {
  //     toast.error('Passwords do not match');
  //     return;
  //   }

  //   if (password.length < 6) {
  //     toast.error('Password must be at least 6 characters long');
  //     return;
  //   }

  //   if (!agreement) {
  //     toast.error('Please agree to the terms and conditions');
  //     return;
  //   }

  //   dispatch(register({ email, password }));
  // };

  React.useEffect(() => {
    if (userData.isAuthenticated) {
      navigate('/dashboard');
    }
  }, [userData.isAuthenticated, navigate]);
  console.log(errors)
  return (
    <>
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
            <form onSubmit={handleSubmit} autoComplete='off'>
              {registerError &&
                <div id="alert-2" className="flex items-center p-4 mb-4 text-red rounded-lg bg-red/10" role="alert">
                  <svg className="flex-shrink-0 w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                  </svg>
                  <div className="ms-3 text-sm font-medium">
                    {registerError}
                  </div>
                  <button type="button" className="ms-auto -mx-1.5 -my-1.5 text-red rounded-lg focus:ring-2 focus:ring-red/40 p-1.5 hover:bg-red/10 inline-flex items-center justify-center h-8 w-8" onClick={(e) => setRegisterError('')}>
                    <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                    </svg>
                  </button>
                </div>
              }
              <Input
                // required={true}
                placeholder='E-mail'
                type='email'
                name='email'
                id='email'
                className={errors.email && touched.email ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.email}
                touched={touched.email}
              />
              <div className='relative'>
                <Input
                  // required={true}
                  placeholder='Potvrdenie e-mailu'
                  type='email'
                  name='confirmationEmail'
                  id='confirmationEmail'
                  className={errors.confirmationEmail && touched.confirmationEmail ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                  value={values.confirmationEmail}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  errors={errors.confirmationEmail}
                  touched={touched.confirmationEmail}
                />
                <p className='text-sm bg-clip-text text-transparent bg-gradient-to-r from-indigo to-cyan'>
                  Zaregistrujte sa a získajte zľavový kód (na email)
                </p>
              </div>
              <div className='relative mt-4'>
                <Input
                  // required={true}
                  placeholder='Heslo'
                  type={passwordVisible ? 'text' : 'password'}
                  name='password'
                  id='password'
                  className={errors.password && touched.password ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  errors={errors.password}
                  touched={touched.password}
                />
                <div onClick={() => setPasswordVisible(!passwordVisible)}>
                  <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                </div>
              </div>
              <div className='relative'>
                <Input
                  // required={true}
                  placeholder='Potvrdenie hesla'
                  type={passwordConfirmationVisible ? 'text' : 'password'}
                  name='confirmationPassword'
                  id='confirmationPassword'
                  className={errors.confirmationPassword && touched.confirmationPassword ? 'border-red focus:border-red focus-visible:ring-red' : ''}
                  value={values.confirmationPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  errors={errors.confirmationPassword}
                  touched={touched.confirmationPassword}
                />
                <div
                  onClick={() =>
                    setPasswordConfirmationVisible(!passwordConfirmationVisible)
                  }
                >
                  <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                </div>
              </div>
              <div className='hidden md:flex items-center justify-center mt-15'>
                <Button
                  type='submit'
                  color='gradient'
                  className=' !border-none !px-[59px]'
                  disabled={isSubmitting}
                >
                  <span className='flex flex-row gap-2'>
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
                    Pokračovať
                  </span>
                </Button>
              </div>
            </form>
            <div className=''>
              <div className=' flex items-start gap-2  '>
                <div className='flex items-center'>
                  <input
                    // required={true}
                    type='checkbox'
                    id='customCheckbox'
                    name='agreement'
                    className={'hidden-checkbox ' + (errors.agreement && touched.agreement ? 'border-red focus:border-red focus-visible:ring-red' : '')}
                    checked={values.agreement}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <label
                    htmlFor='customCheckbox'
                    className='styled-checkbox'
                  ></label>
                </div>
                <p className={`text-sm font-light ${errors.agreement && touched.agreement ? 'text-red' : ''}`}>
                  {' '}
                  Súhlasím so{' '}
                  <span className='underline'>
                    Všeobecnými podmienkami
                  </span>{' '}
                  používania, s ich obsahom som sa oboznámil/a a zaväzujem sa
                  ich dodržiavať. Zároveň potvrdzujem, že som bol/a riadne
                  informovaný/á, že udelením súhlasu so začatím poskytovania
                  služby QUICKSend pred uplynutím lehoty (14 dní) na odstúpenie
                  od zmluvy strácam právo na odstúpenie od zmluvy{' '}
                  <span className='font-semibold'>
                    a vyslovene súhlasím aby mi bola služba QuickSend poskytnutá
                    pred uplynutím lehoty (14 dní) na odstúpenie od zmluvy.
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
              {/* {
                errors.agreement && touched.agreement ?
                  (
                    <span className="ml-[30px] inline-flex text-sm text-red">{errors.agreement}</span>
                  ) : null
              } */}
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
    </>
  );
}

export default Register;
