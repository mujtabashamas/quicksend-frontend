import Plus from '../../Icons/Plus';
import React, { useCallback, useEffect, useState } from 'react';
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

import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';
import { toast } from 'react-toastify';
import { useAppSelector, useAppDispatch } from '../../store';
import { resendEmailVerification } from '../../features';
import {
  getCategories,
  getEmailStrategies,
  startEmailStrategy,
  getSenderEmails,
} from '../../api/index';
import Loader from 'components/Loader';

// const Data = [
//   {
//     title: 'Nerozhodnutí klienti',
//     type: 'ExampleCo',
//   },
//   {
//     title: 'Uzatvorení klienti',
//     type: 'GCHAT',
//   },
//   {
//     title: 'Nerozhodnutí klienti',
//     type: 'ExampleCo',
//   },
//   {
//     title: 'Uzatvorení klienti',
//     type: 'GCHAT',
//   },
//   {
//     title: 'Uzatvorení klienti',
//     type: 'GCHAT',
//   },
//   {
//     title: 'Nerozhodnutí klienti',
//     type: 'ExampleCo',
//   },
//   {
//     title: 'Uzatvorení klienti',
//     type: 'GCHAT',
//   },
//   {
//     title: 'Uzatvorení klienti',
//     type: 'GCHAT',
//   },
// ];

function Dashboard() {
  const [isOpen, setIsOpen] = React.useState(false);
  const dispatch = useAppDispatch();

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

  const userData = useAppSelector((state) => state.userData);
  const [pageLoader, setPageLoader] = React.useState(true);
  const [refreshCategories, setRefreshCategories] = React.useState(false);

  const [categories, setCategories] = React.useState([]);
  const [strategies, setStrategies] = React.useState([]);
  const [fillteredStrategies, setFillteredStrategies] = React.useState([]);

  const getCats = async () => {
    const response = await getCategories();
    if (response) {
      console.log('Categories', response);
      setCategories(response);
    }
  };

  const getStrategies = async () => {
    const response = await getEmailStrategies();
    if (response) {
      console.log('Strategies', response);
      setStrategies(response);
      setFillteredStrategies(response);
      setPageLoader(false);
    }
  };

  const [senderEmails, setSenderEmails] = React.useState([]);

  const getEmails = async () => {
    const response = await getSenderEmails();
    if (response) {
      console.log('Sender Emails', response)
      setSenderEmails(response);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await getCats();
      await getEmails();
      await getStrategies();
    };

    fetchData();
    console.log(strategies);
  }, [isOpen]);

  useEffect(() => {
    if (refreshCategories) {
      getCats();
      setRefreshCategories(!refreshCategories);
    }
  }, [refreshCategories]);


  const [selects, setSelects] = React.useState('Všetko');
  function handleSelects(selectsType) {
    setSelects(selectsType);
    if (selectsType === 'Všetko') {
      setFillteredStrategies(strategies);
      return;
    }
    const filteredStrategies = strategies.filter(
      (strategy) => strategy.category === selectsType
    );

    setFillteredStrategies(filteredStrategies);
  }

  return (
    <div className='relative h-full w-full min-h-screen'>
      {(userData.loading || pageLoader) && <Loader />}
      <div className='flex flex-col w-full mx-auto mt-3 md:mt-0'>
        <div className='hidden md:flex items-center z-10 bg-white  flex-wrap  pb-[0rem]  gap-2 md:gap-5 overflow-blur-right'>
          <div className=''>
            <AddPopOver refreshCategories={refreshCategories} setRefreshCategories={setRefreshCategories} emailsOfSender={senderEmails} />
          </div>

          <div
            onClick={() => handleSelects('Všetko')}
            className={`${selects === 'Všetko' && 'gradient-box before:!-m-1 z-10 h-full'
              }  min-w-[140px] `}
          >
            <div className='text-base md:text-xl font-semibold text-black bg-gray-40 w-full px-3 md:px-8 rounded-[5px] block  py-2 cursor-pointer text-center '>
              Všetko
            </div>
          </div>

          {categories.map((category, index) => (
            <div
              key={index}
              className='cursor-pointer font-poppins text-base md:text-xl font-semibold flex gap-1 items-center '
            >
              <div
                onClick={() => handleSelects(category.name)}
                className={`${selects === category.name &&
                  'gradient-box before:!-m-1 z-10 h-full'
                  } `}
              >
                <p
                  className={`rounded-[10px] px-3 md:px-8 py-2 text-black bg-gray-40 text-center`}
                >
                  {category.name}
                </p>
              </div>
              <PopOver data={category} refreshCategories={refreshCategories} setRefreshCategories={setRefreshCategories} emailsOfSender={senderEmails} />
            </div>
          ))}
        </div>

        <div className='md:hidden flex items-center z-10 bg-white  flex-wrap  pb-[0rem] gap-4 overflow-blur-right'>
          <div className=''>
            <AddPopOver />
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
            categories={categories}
            strategies={strategies}
            setFillteredStrategies={setFillteredStrategies}
            senderEmails={senderEmails}
            refreshCategories={refreshCategories}
            setRefreshCategories={setRefreshCategories}
          />
          {/* <PopOver openPopUp={mobileAddonPopup} /> */}
        </div>

        <h2 className='text-xl font-semibold mt-4 md:mt-8 mb-3 md:mb-6'>
          Moje mail stratégie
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
          {fillteredStrategies.map((item, index) => {
            return <BoxItem key={index} item={item} openModal={openModal} />;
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

  const [clients, setClients] = React.useState([]);
  const [clientName, setClientName] = React.useState('');
  const [clientEmail, setClientEmail] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [importLoading, setImportLoading] = React.useState(false);

  const handleStartStrategy = async (e) => {
    e.preventDefault();

    if (!clientName.trim()) {
      toast.error('Client name is required');
      return;
    }

    if (!clientEmail.trim()) {
      toast.error('Client email is required');
      return;
    }

    setClients([{ clientName: clientName, customerEmail: clientEmail }]);

    setLoading(true);
    const response = await startEmailStrategy({
      id: item._id,
      clients: clients,
      type: 'single',
    });
    if (response) {
      setClientName('');
      setClientEmail('');
      setClients([]);
      setLoading(false);
      setOpen(false);
    }
    setLoading(false);
  };

  const [errorMsg, setErrorMsg] = useState('');

  const onDrop = (acceptedFiles) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0]; // Assuming the data is in the first sheet
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // Assuming your Excel sheet has "clientName" and "customerEmail" columns
        const allclients = jsonData.slice(1).map((row) => ({
          clientName: row[0],
          customerEmail: row[1],
        }));

        console.log(allclients);

        // Update the state with the fetched clients data
        setClients(allclients);
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: '.xlsx, .xls', // Accept only Excel files
    maxFiles: 1, // Limit to only one file
  });

  const handleImportStartStrategy = async (e) => {
    e.preventDefault();

    if (clients.length === 0) {
      setErrorMsg('Please upload a file');
      return;
    }

    setImportLoading(true);
    const response = await startEmailStrategy({
      id: item._id,
      clients: clients,
      type: 'bulk',
    });
    if (response) {
      setClients([]);
      setImportLoading(false);
      setOpen(false);
    }
    setImportLoading(false);
  };

  return (
    <div className='relative w-full'>
      {!open && (
        <div className=' bg-white rounded-[20px] w-full h-[205px] py-4 px-[22px] border-[3px] border-[#EEE] flex flex-col items-between justify-between'>
          <div>
            <h1 className='text-sm font-normal text-gray-90'>
              {item.category}
            </h1>
            <h2 className='text-xl font-semibold text-gray-500'>{item.name}</h2>
          </div>
          <div>
            <div className='flex justify-between items-center mb-3.5 font-poppins'>
              <Link
                to={`/dashboard/analyze`} state={{ ...item }}
                className='py-1 px-2.5 border border-[#EEE] rounded-md bg-gray-40  text-xs font-semibold'
              >
                {' '}
                Analýza stratégie
              </Link>
              <Link
                to={`/dashboard/strategy/${item._id}`}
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
                  <Input
                    placeholder='Napíšte meno . . .'
                    className=''
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                  <p className='mb-2'>Email klienta *</p>
                  <Input
                    type='email'
                    placeholder='Napíšte E-Mail . . .'
                    className=''
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                  <Button
                    color='gradient'
                    type='submit'
                    className='w-full flex items-center gap-2 justify-center'
                    onClick={(e) => {
                      handleStartStrategy(e);
                    }}
                  >
                    <span className='flex flex-row justify-center gap-2'>
                      {loading && (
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
                      <span className='w-full flex items-center gap-2 justify-center'>
                        Spustiť mail stratégiu <Play />
                      </span>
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
                  <div {...getRootProps()} className='dropzone'>
                    <input {...getInputProps()} />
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
                        {errorMsg && <p className='error'>{errorMsg}</p>}
                      </div>
                    </div>
                  </div>
                  <Button
                    color='gradient'
                    className=' w-full flex items-center gap-2 justify-center'
                    onClick={(e) => handleImportStartStrategy(e)}
                  >
                    <span className='flex flex-row justify-center gap-2'>
                      {importLoading && (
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
                      <span className='w-full flex items-center gap-2 justify-center'>
                        Spustiť mail stratégiu <Play />{' '}
                      </span>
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
