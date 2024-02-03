import Button from 'components/Button'
import Input from 'components/Input'
import React, { useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import { updatePassword, updateConfirmPassword, updateResetCode, resetPassword } from '../../features';

import { toast } from 'react-toastify';

function Forget() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const resetCode = queryParams.get('code');

  useEffect(() => {
    handleResetCode(resetCode);
    if (!resetCode) {
      navigate('/login');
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
    if (!userData.password || !userData.confirmPassword) {
      // Empty passwords, show toast and return
      toast.error('Please enter both new password and confirm password.');
      return;
    }

    if (userData.password !== userData.confirmPassword) {
      // Passwords don't match, show toast and return
      toast.error('Passwords do not match.');
      return;
    }
    dispatch(resetPassword());
  }, [dispatch, userData.newPassword, userData.confirmPassword]);

  return (
    <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
      <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12'>
        <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>Zmena hesla</h1>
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
            <Button type='submit' className=' w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white '>Uložiť</Button>
          </div>

        </form>
      </div>
    </div>)
}

export default Forget