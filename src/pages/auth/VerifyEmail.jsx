import Button from 'components/Button';
import { resendEmailVerification, checkToken } from '../../features';
import React, { useCallback, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import Footer from 'components/Footer';
import NavBar from 'components/NavBar';
import Loader from 'components/Loader';

function VerifyEmail() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleResendEmailVerification = useCallback(
    () => dispatch(resendEmailVerification()),
    [dispatch]
  );

  useEffect(() => {
    if (userData.user) {
      console.log(userData.user);
      dispatch(checkToken());
      if (userData?.user?.isVerified) {
        navigate('/dashboard');
      }
    } else {
      navigate('/login');
    }
  }, [navigate, userData?.user?.isVerified]);

  return (
    <>
      {userData.loading ? (
        <Loader />
      ) : (
        <>
          <NavBar />
          <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
            <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12 my-8 md:my-0'>
              {userData.user && (
                <>
                  {!userData.user.isVerified && (
                    <div className='flex items-center justify-center text-base md:text-xl font-semibold text-black bg-gray-40 w-full px-3 md:px-8 rounded-[5px] py-2 cursor-pointer'>
                      Email is not verified
                      <Button
                        color='gradient'
                        className='!border-none ml-4'
                        onClick={() => handleResendEmailVerification()}
                      >
                        Resend Email
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <Footer />
        </>
      )}
    </>
  );
}

export default VerifyEmail;
