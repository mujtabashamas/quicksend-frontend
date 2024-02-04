import Plus from '../../Icons/Plus';
import React, { useCallback } from 'react';
import Button from 'components/Button';
import DashboardModal from 'components/Modals/DashboardModal';
import PopOver from 'components/PopOver';
import { Link } from 'react-router-dom';
import AddPopOver from 'components/AddPopOver';
import Upload from 'Icons/Upload';
import Download from 'Icons/Download';
import Play from 'Icons/Play';
import Input from 'components/Input';
import { useMyContext } from 'context/index';
import BackArrow from 'Icons/BackArrow';
import CategoryModal from 'components/Modals/CategoryModal';

import { toast } from 'react-toastify';
import { useAppSelector, useAppDispatch } from '../../store';
import { resendEmailVerification } from '../../features';

const Data = [
  {
    title: 'Nerozhodnutí klienti',
    type: 'ExampleCo',
  },
  {
    title: 'Uzatvorení klienti',
    type: 'GCHAT',
  },
  {
    title: 'Nerozhodnutí klienti',
    type: 'ExampleCo',
  },
  {
    title: 'Uzatvorení klienti',
    type: 'GCHAT',
  },
  {
    title: 'Uzatvorení klienti',
    type: 'GCHAT',
  },
  {
    title: 'Nerozhodnutí klienti',
    type: 'ExampleCo',
  },
  {
    title: 'Uzatvorení klienti',
    type: 'GCHAT',
  },
  {
    title: 'Uzatvorení klienti',
    type: 'GCHAT',
  },
];

function Dashboard() {
  const [isOpen, setIsOpen] = React.useState(false);
  const dispatch = useAppDispatch();

  const handleResendEmailVerification = useCallback(
    () => dispatch(resendEmailVerification()),
    [dispatch]
  );

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  const [isOpenCategory, setIsOpenCategory] = React.useState(false);
  const [mobileAddonPopup, setIsMobileAddonPopup] = React.useState(false);

  function closeModalCategory(externalPopUp) {
    setIsOpenCategory(false);
    if (externalPopUp) {
      // setTimeout(() => {
      setIsMobileAddonPopup(true);

      // }, 2000);
    }
  }

  function openModalCategory() {
    setIsMobileAddonPopup(false);
    setIsOpenCategory(true);
  }

  const { state } = useMyContext();

  const [selects, setSelects] = React.useState('Všetko');
  function handleSelects(selectsType) {
    setSelects(selectsType);
  }

  const userData = useAppSelector((state) => state.userData);

  return (
    <div className='relative h-full w-full'>
      {(state.dashboardLoader || userData.loading) && (
        <div class='spinner-container'>
          <div class='dot-spinner'>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
            <div class='dot-spinner__dot'></div>
          </div>
        </div>
      )}
      <div className='flex flex-col w-full mx-auto mt-3 md:mt-0'>
        <div className='hidden md:flex items-center z-10 bg-white  flex-wrap  pb-[0rem]  gap-2 md:gap-5 overflow-blur-right'>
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
          <div className=''>
            <AddPopOver />
          </div>

          <div
            onClick={() => handleSelects('Všetko')}
            className={`${
              selects === 'Všetko' && 'gradient-box before:!-m-1 z-10 h-full'
            }  min-w-[140px] `}
          >
            <div className='text-base md:text-xl font-semibold text-black bg-gray-40 w-full px-3 md:px-8 rounded-[5px] block  py-2 cursor-pointer text-center '>
              Všetko
            </div>
          </div>

          <div className='cursor-pointer font-poppins text-base md:text-xl font-semibold flex gap-1 items-center '>
            <div
              onClick={() => handleSelects('ExampleCo')}
              className={`${
                selects === 'ExampleCo' && 'gradient-box before:!-m-1 z-10 h-full'
              }  min-w-[140px] `}
            >
              <p
                className={`rounded-[5px] px-3 md:px-8 py-2 text-black bg-gray-40 text-center`}
              >
                ExampleCo
              </p>
            </div>
            <PopOver />
          </div>

          <div className='cursor-pointer font-poppins text-base md:text-xl font-semibold flex gap-1 items-center '>
            <div
              onClick={() => handleSelects('GCHAT')}
              className={`${
                selects === 'GCHAT' && 'gradient-box before:!-m-1 z-10 h-full'
              }  min-w-[140px] `}
            >
              <p
                className={`rounded-[5px] px-3 md:px-8 py-2 text-black bg-gray-40 text-center`}
              >
                GCHAT
              </p>
            </div>
            <PopOver />
          </div>
        </div>

        <div className='md:hidden flex items-center z-10 bg-white  flex-wrap  pb-[0rem] gap-4 overflow-blur-right'>
          <div className=''>
            <AddPopOver openPopUp={mobileAddonPopup} />
          </div>

          <div
            onClick={openModalCategory}
            className={`gradient-box before:!-m-1 z-10 h-full min-w-[140px] `}
          >
            <div className='text-base md:text-xl font-semibold text-black bg-gray-40 w-full px-8 rounded-[5px] block  py-2 cursor-pointer text-center '>
              Zvoliť kategóriu
            </div>
          </div>

          <CategoryModal
            isOpenCategory={isOpenCategory}
            closeModalCategory={closeModalCategory}
          />
        </div>

        <h2 className='text-xl font-semibold mt-4 md:mt-8 mb-3 md:mb-6'>
          Vaše mail stratégie
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-[1.5rem] md:gap-10'>
          <Link
            to='/dashboard/strategy'
            className='relative bg-gradient-to-r from-indigo to-cyan   cursor-pointer rounded-[20px] w-full h-[205px]'
          >
            <div className='absolute inset-0 flex justify-center items-center'>
              <Plus className='w-20 h-20' />
            </div>
          </Link>
          {Data.map((item) => {
            return <BoxItem item={item} openModal={openModal} />;
          })}
          <DashboardModal isOpen={isOpen} closeModal={closeModal} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

function BoxItem({ item, openModal }) {
  const [open, setOpen] = React.useState(false);
  const [account, setAccount] = React.useState('');

  function handleAccountClick(accountType) {
    setAccount(accountType);
  }

  return (
    <div className='relative w-full'>
      {!open && (
        <div className=' bg-white rounded-[20px] w-full h-[205px] py-4 px-[22px] border-[3px] border-[#EEE] flex flex-col items-between justify-between'>
          <div>
            <h1 className='text-sm font-normal text-gray-90'>{item.type}</h1>
            <h2 className='text-xl font-semibold text-gray-500'>
              {item.title}
            </h2>
          </div>
          <div>
            <div className='flex justify-between items-center mb-3.5 font-poppins'>
              <Link
                to='/dashboard/analyze'
                className='py-1 px-2.5 border border-[#EEE] rounded-md bg-gray-40  text-xs font-semibold'
              >
                {' '}
                Analýza stratégie
              </Link>
              <Link
                to='/dashboard/strategy'
                className='py-1 px-2.5 border border-[#EEE] rounded-md bg-gray-40  text-xs font-semibold'
              >
                Upraviť
              </Link>
            </div>
            <Button
              color='gradient'
              onClick={() => setOpen(true)}
              className='!text-sm w-full !rounded-[10px] '
            >
              Použiť mail stratégiu
            </Button>
          </div>
        </div>
      )}
      {open && (
        <div className=' top-0 bottom-0 w-full gradient-box before:rounded-[22px]'>
          {open && !account && (
            <div className='bg-white  rounded-[20px]  relative'>
              <div className='px-4 py-3 flex items-center gap-4'>
                <div className='cursor-pointer' onClick={() => setOpen(false)}>
                  <BackArrow className='w-2.5 h-5' />
                </div>
                <h1 className='text-base font-semibold text-black'>
                  Zvoľte typ vloženia emailu
                </h1>
              </div>
              <div className=' px-6 pb-6 pt-6  border-[#EEE] border-2 border-x-0 border-b-0'>
                <p className='text-xs mb-5 font-normal text-gray-90'>
                  Mailovú stratégiu môžete spustiť na jedného klienta, alebo
                  skupinu klientov.
                </p>
                <div className='grid grid-cols-2 gap-5'>
                  <Button
                    color='gradient'
                    onClick={() => handleAccountClick('vlozit')}
                    className='!text-sm  w-full !border-none !px-1'
                  >
                    Vložiť klienta
                  </Button>
                  <div className='gradient-box before:!-m-1 z-[9]'>
                    <Button
                      onClick={() => handleAccountClick('import')}
                      className='!text-[12px] text-black bg-white w-full !px-1 '
                    >
                      Import klientov
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {account === 'vlozit' && (
            <div className=' relative  '>
              <div className='p-5 rounded-[20px] bg-white text-black'>
                <div className='flex  items-center gap-4  mb-6'>
                  <div
                    className='cursor-pointer'
                    onClick={() => {
                      handleAccountClick('');
                    }}
                  >
                    <BackArrow className='w-2.5 h-5' />
                  </div>
                  <div className='text-base font-semibold  text-black'>
                    Vložte klienta do stratégie
                  </div>
                </div>

                <form action=''>
                  <p className='mb-2'>Meno klienta *</p>
                  <Input placeholder='Napíšte meno . . .' className='' />
                  <p className='mb-2'>Email klienta *</p>
                  <Input type='email' placeholder='Napíšte E-Mail . . .' />
                  <Button
                    color='gradient'
                    type='submit'
                    className='w-full flex items-center gap-2 justify-center'
                  >
                    <span className='w-full flex items-center gap-2 justify-center'>
                      Spustiť mail stratégiu <Play />
                    </span>
                  </Button>
                </form>
              </div>
            </div>
          )}

          {account === 'import' && (
            <>
              <div className=' relative   '>
                <div className='p-5 rounded-[20px] bg-white text-black'>
                  <div className='flex  items-center gap-4  mb-6'>
                    <div
                      className='cursor-pointer'
                      onClick={() => {
                        handleAccountClick('');
                      }}
                    >
                      <BackArrow className='w-2.5 h-5' />
                    </div>
                    <div className='text-base font-semibold  text-black'>
                      Importujte klientov do stratégie
                    </div>
                  </div>
                  <div className='flex items-center gap-3 mb-5'>
                    <Upload />
                    <div>
                      <h1 className='text-sm font-normal'>
                        Stiahnite si predlohu
                      </h1>
                      <p className='text-[10px] font-normal text-gray-90'>
                        Stiahnite si predlohový Excel dokument na zabezpečenie
                        skupinového importu.
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-3 mb-4'>
                    <Download />
                    <div>
                      <h1 className='text-sm font-normal'>
                        Vložte dokument na import
                      </h1>
                      <p className='text-[10px] font-normal text-gray-90'>
                        Vložte vami upravený Excel dokument na rýchly import
                        kontaktov.
                      </p>
                    </div>
                  </div>
                  <Button
                    color='gradient'
                    className=' w-full flex items-center gap-2 justify-center'
                  >
                    <span className='w-full flex items-center gap-2 justify-center'>
                      Spustiť mail stratégiu <Play />{' '}
                    </span>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
