import React, { useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'
import Play from '../../Icons/Play'
import Upload from '../../Icons/Upload'
import Download from '../../Icons/Download'

function DashboardModal({ closeModal, isOpen }) {


    const [account, setAccount] = useState('select');


    useEffect(() => {
        if (isOpen) {
            setAccount('select');
 
        }
    }, [isOpen]);

    function handleAccountClick(accountType) {
        setAccount(accountType);
  
    }

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[99999]" onClose={() => { }}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-[#00000063] " />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >

                            <Dialog.Panel className="w-full max-w-[350px] transform overflow-hidden rounded-[20px] bg-transparent text-gray-500 text-start align-middle transition-all z-[9999999] relative">
                                {/* 
                                {account === 'select' ? */}
                                <div className='bg-white'>
                                    <div className='px-5 pt-5 pb-2'>
                                        <Dialog.Title
                                            as="h3"
                                            className="text-sm font-normal text-gray-90"
                                        >
                                            ExampleCo
                                        </Dialog.Title>

                                        <h1 className='text-xl font-semibold'>Nerozhodnutí klienti</h1>
                                    </div>
                                    <div className='bg-black/15 px-5 pb-5 pt-3 shadow-xl3 border-[#EEE] border-2 border-x-0 border-b-0'>
                                        <div className='flex justify-between items-center mb-5'>
                                            <h2 className='text-base font-semibold'>Vyberte typ vloženia kontaktov</h2>
                                            <div onClick={closeModal} className='cursor-pointer'>
                                                <Close className='w-4 h-4' />
                                            </div>
                                        </div>
                                        <p className='text-[10px] mb-3.5 mr-16 font-normal text-gray-90'>Spustiť mailovú stratégiu môžete na jeden kontakt, alebo skupinu kontaktov.</p>
                                        <div className='grid grid-cols-2 gap-5'>
                                            <Button color='gradient' onClick={() => handleAccountClick('vlozit')} className='!text-sm  w-full !border-none !px-4 md:!px-5'>Vložiť klienta</Button>
                                            <div className='gradient-box'>
                                                <Button onClick={() => handleAccountClick('import')} className='!text-sm text-black bg-white w-full !px-4 md:!px-5'>Import klientov</Button>
                                            </div>

                                        </div>
                                    </div>

                                </div>
                                {account === 'vlozit' &&
                                    <div className=' relative '>
                                        <div className='ml-12'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="38" viewBox="0 0 32 38" fill="none">
                                                <path d="M9.69039 0H21.7033V19.1919H31.3937L15.6968 38L0 19.1919H9.69039V0Z" fill="black" />
                                            </svg>
                                        </div>
                                        <div className='p-5 bg-white'>

                                            <div
                                                className="text-base font-semibold  mb-6"
                                            >
                                                Vložte klienta do stratégie
                                            </div>

                                            <form action="">
                                                <p className='mb-2'>Meno klienta *</p>
                                                <Input placeholder='Napíšte meno . . .' className='' />
                                                <p className='mb-2'>Email klienta *</p>
                                                <Input type='email' placeholder='Napíšte E-Mail . . .' />
                                                <Button color='gradient' type='submit' className=' w-full flex items-center gap-2 justify-center'>Spustiť mail stratégiu <Play /></Button>
                                            </form>

                                        </div>
                                    </div>
                                }


                                {account === 'import' &&
                                    <>
                                        <div className=' relative  '>
                                            <div className='w-full flex justify-end '>
                                                <svg xmlns="http://www.w3.org/2000/svg" className='mr-12' width="32" height="38" viewBox="0 0 32 38" fill="none">
                                                    <path d="M9.69039 0H21.7033V19.1919H31.3937L15.6968 38L0 19.1919H9.69039V0Z" fill="black" />
                                                </svg>
                                            </div>
                                            <div className='p-5 bg-white'>
                                                <div onClick={closeModal} className='absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer'>
                                                    <Close className='w-4 h-4' />
                                                </div>
                                                <div

                                                    className="text-base font-semibold  mb-6"
                                                >
                                                    Importujte klientov do stratégie
                                                </div>
                                                <div className='flex items-center gap-3 mb-5'>
                                                    <Upload />
                                                    <div>
                                                        <h1 className='text-sm font-normal'>Stiahnite si predlohu</h1>
                                                        <p className='text-[10px] font-normal text-gray-90'>Stiahnite si predlohový Excel dokument
                                                            na zabezpečenie skupinového importu.</p>
                                                    </div>
                                                </div>
                                                <div className='flex items-center gap-3 mb-4'>
                                                    <Download />
                                                    <div>
                                                        <h1 className='text-sm font-normal'>Vložte dokument na import</h1>
                                                        <p className='text-[10px] font-normal text-gray-90'>Vložte vami upravený Excel dokument
                                                            na rýchly import kontaktov.</p>
                                                    </div>
                                                </div>
                                                <Button color='gradient' className=' w-full flex items-center gap-2 justify-center'>Spustiť mail stratégiu <Play /></Button>
                                            </div>
                                        </div>
                                    </>
                                }

                            </Dialog.Panel>


                        </Transition.Child>

                    </div>

                </div>

            </Dialog>
        </Transition >
    )
}

export default DashboardModal





