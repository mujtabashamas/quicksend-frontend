import Button from 'components/Button';
import Input from 'components/Input';
import React, { useCallback, useEffect } from 'react';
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

  useEffect(() => {
    if (!resetCode || resetCode === '') {
      if (userData.user) {
        navigate('/dashboard');
      } else {
        navigate('/login');
      }
    } else {
      handleResetCode(resetCode);
    }
  }, [resetCode, navigate]);

  const handlePasswordChange = useCallback(
    (value) => dispatch(updatePassword(value)),
    [dispatch]
  );

  const handleConfirmPasswordChange = useCallback(
    (value) => dispatch(updateConfirmPassword(value)),
    [dispatch]
  );

  const handleResetCode = useCallback(
    (value) => dispatch(updateResetCode(value)),
    [dispatch]
  );

  const handleResetPassword = useCallback(() => {
    if (userData.password === '') {
      toast.error('Password cannot be empty.');
      return;
    }

    if (userData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    if (userData.confirmPassword === '') {
      toast.error('Confirm password cannot be empty.');
      return;
    }

    if (userData.confirmPassword.length < 6) {
      toast.error('Confirm password must be at least 6 characters long.');
      return;
    }

    if (userData.password !== userData.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    dispatch(resetPassword());
  }, [dispatch, userData.newPassword, userData.confirmPassword]);

  return (
    <>
      {userData.loading ? (
        <Loader />
      ) : (
        <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
          <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12'>
            <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>
              Zmena hesla
            </h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleResetPassword();
              }}
            >
              <Input
                placeholder='Nové heslo'
                className='mb-4'
                value={userData.newPassword}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />

              <Input
                placeholder='Zopakujte nové heslo'
                className='mb-4'
                value={userData.confirmPassword}
                onChange={(e) => handleConfirmPasswordChange(e.target.value)}
              />

              <div className='flex items-center justify-start'>
                <Button
                  type='submit'
                  className=' w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white'
                  onClick={(e) => {
                    e.preventDefault();
                    handleResetPassword();
                  }}
                >
                  Uložiť
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Forget;
