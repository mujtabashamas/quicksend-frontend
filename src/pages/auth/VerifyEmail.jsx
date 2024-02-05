import Button from 'components/Button';
import { resendEmailVerification, checkToken } from '../../features';
import React, { useCallback, useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';
import Footer from 'components/Footer';
import NavBar from 'components/NavBar';
import Loader from 'components/Loader';

function VerifyEmail() {
  const userData = useAppSelector((state) => state.userData);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const handleResendEmailVerification = () => {
    if (userData.reqLoading) return;
    dispatch(resendEmailVerification());
  };

  useEffect(() => {
    if (userData.user) {
      setLoading(false);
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
      {loading ? (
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
                        <span className='flex flex-row justify-center gap-2'>
                          {userData.reqLoading && (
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
                          Resend Email
                        </span>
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
