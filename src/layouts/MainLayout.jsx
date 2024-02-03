import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from 'components/Header';
import Footer from 'components/Footer';

import { useAppSelector, useAppDispatch } from '../store';
import { useNavigate } from 'react-router-dom';
import { checkToken } from '../features';

export default function MainLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const userData = useAppSelector((state) => state.userData);

  useEffect(() => {
    if (userData.user) {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div>
      <Header />
      <main className='mx-auto '>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
