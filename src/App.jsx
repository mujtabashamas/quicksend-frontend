import './App.css';
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom';
import LazyLoader from 'components/LazyLoader';
import { Suspense, lazy, useEffect } from 'react';
import MainLayout from 'layouts/MainLayout';
import DashboardLayout from 'layouts/DashboardLayout';
import { useNavigate } from 'react-router-dom';
// import "swiper/css/navigation";

import 'swiper/css';

import Dashboard from 'pages/dashboard/Dashboard';
import Login from 'pages/auth/Login';
import Register from 'pages/auth/Register';
import VerifyEmail from 'pages/auth/VerifyEmail';
import GDPR from 'pages/auth/GDPR';
import AboutServices from 'pages/auth/AboutServices';
import ForgetPassword from 'pages/auth/ForgetPassword';
import PublicContract from 'pages/auth/PublicContract';
import Forget from 'pages/auth/Forget';
import { useLocation } from 'react-router-dom';
import ScrollOnTop from 'components/ScrollOnTop';
import { Contextprovider } from './context/index';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallback from './ErrorFallback';

const Saprava = lazy(() => import('pages/dashboard/Saprava'));
const Predplatne = lazy(() => import('pages/dashboard/Predplatne'));
const Support = lazy(() => import('pages/dashboard/Support'));
const Moje = lazy(() => import('pages/dashboard/Moje'));
const Profile = lazy(() => import('pages/dashboard/Profile'));
const Analyze = lazy(() => import('pages/dashboard/Analyze'));
const Strategy = lazy(() => import('pages/dashboard/Strategy'));
const CreateEmail = lazy(() => import('pages/dashboard/CreateEmail'));
const EditEmail = lazy(() => import('pages/dashboard/EditEmail'));

import { useAppSelector } from './store';

function App() {
  const Data = [
    {
      title: 'Poslanie prezentácie spoločnosti',
      days: '7',
    },
    {
      title: 'Pripomenutie sa',
      days: '7',
    },
    {
      title: 'Poslanie zľavy na službu 10%',
      days: '14',
    },
    {
      title: 'Pripomenutie sa',
      days: '30',
    },
    {
      title: 'Pripomenutie sa',
      days: '60',
    },
    {
      title: 'Pripomenutie sa',
      days: '90',
    },
  ];

  const user = useAppSelector((state) => state?.userData?.user);

  // useEffect(() => {
  //   if (user) {
  //     console.log(user);
  //   }
  // }, [user, navigate]);

  return (
    <>
      <Contextprovider>
        <Router>
          <ScrollOnTop />

          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Routes>
              <Route path='/' element={<Navigate replace to='/login' />} />
              <Route path='/' element={<MainLayout />}>
                <Route path='login' element={<Login />} />
                <Route path='register' element={<Register />} />
                <Route path='gdpr' element={<GDPR />} />
                <Route path='about-services' element={<AboutServices />} />
                <Route path='forget-password' element={<ForgetPassword />} />
                <Route path='forget' element={<Forget />} />
                <Route path='public-contract' element={<PublicContract />} />
              </Route>
              {/* {user && ( */}

              <Route path='verify-email' element={<VerifyEmail />} />
              {!user?.isVerified ? (
                <>
                  <Route path='/dashboard/*' element={<Navigate replace to='/verify-email' />} />
                </>
              ) : (
                <>
                  <Route path='/dashboard/*' element={<DashboardLayout />}>
                    <Route index element={renderLazyComponent(Dashboard)} />
                    <Route path='saprava' element={renderLazyComponent(Saprava)} />
                    <Route
                      path='predplatne'
                      element={renderLazyComponent(Predplatne)}
                    />
                    <Route path='support' element={renderLazyComponent(Support)} />
                    <Route path='moje' element={renderLazyComponent(Moje)} />
                    <Route path='profile' element={renderLazyComponent(Profile)} />
                    <Route path='analyze' element={renderLazyComponent(Analyze)} />
                    <Route
                      path='strategy'
                      element={renderLazyComponent(Strategy)}
                    />
                    <Route
                      path='strategy/:strategyId'
                      element={renderLazyComponent(Strategy)}
                    />
                    <Route
                      path=':strategyId/create-email'
                      element={renderLazyComponent(CreateEmail)}
                    />
                    <Route
                      path=':strategyId/create-email/:emailId'
                      element={renderLazyComponent(EditEmail)}
                    />
                  </Route>
                </>
              )}
              {/* )} */}
            </Routes>
          </ErrorBoundary>
        </Router>
      </Contextprovider>
    </>
  );
}

export default App;

function renderLazyComponent(Component) {
  return (
    <Suspense fallback={<div></div>}>
      <Component />
    </Suspense>
  );
}
