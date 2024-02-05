import Button from 'components/Button';
import Input from 'components/Input';
import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from 'components/Loader';

import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import {
  updatePassword,
  updateConfirmPassword,
  updateResetCode,
  resetPassword,
} from '../../features';

import { toast } from 'react-toastify';

function Forget() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const resetCode = queryParams.get('code');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (!resetCode || resetCode === '') {
      if (userData.user) {
        navigate('/dashboard');
      } else {
        navigate('/login');
      }
    }
  }, [resetCode, navigate]);

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (password === '') {
      toast.error('Password cannot be empty.');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    if (confirmPassword === '') {
      toast.error('Confirm password cannot be empty.');
      return;
    }

    if (confirmPassword.length < 6) {
      toast.error('Confirm password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    dispatch(resetPassword({ password, confirmPassword, resetCode }));
  };

  return (
    <>
      <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
        <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12'>
          <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>
            Zmena hesla
          </h1>
          <form onSubmit={handleResetPassword}>
            <Input
              placeholder='Nové heslo'
              className='mb-4'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Input
              placeholder='Zopakujte nové heslo'
              className='mb-4'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <div className='flex items-center justify-start'>
              <Button
                type='submit'
                className=' w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white'
              >
                <span className="flex flex-row justify-center gap-2">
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
                  Uložiť
                </span>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Forget;
