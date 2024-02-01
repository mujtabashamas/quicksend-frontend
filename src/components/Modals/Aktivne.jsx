import { Dialog, Transition } from '@headlessui/react'
import React, { Fragment, useEffect, useState } from 'react'
import No from '../../Icons/No'
import Yes from '../../Icons/Yes'

export default function Aktivne({ closeModal, isOpen }) {


    const [steps, setSteps] = React.useState(1);
    useEffect(() => {
        // Reset steps to 1 whenever the modal is opened
        if (isOpen) {
          setSteps(1);
        }
      }, [isOpen]);
    
    function handelSteps() {
        if (steps === 1) {
            setSteps(prev => prev + 1);
        }

        else if (steps === 2) {
            dispatch(closeModal());
        }
    }
    function stepBack() {
        setSteps(curent => curent - 1)
    }
    return (
        <>


            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-[99999]" onClose={closeModal}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-[#00000063]" />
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
                                <Dialog.Panel className="w-full max-w-[510px] transform overflow-hidden rounded-2xl bg-white px-5 md:px-[61px] py-10 text-gray-500 text-center align-middle transition-all">
                                    {steps === 1 ?
                                        <>
                                            <Dialog.Title
                                                as="h3"
                                                className="text-2xl md:text-[36px] font-bold  mb-4"
                                            >
                                                Aktivovať predplatné
                                            </Dialog.Title>

                                            <p className="text-lg font-normal mb-6">
                                                Želáte si aktivovať plné predplatné za 49 € na 30 dní?
                                            </p>

                                            <div className='flex items-center justify-center gap-[55px]'>
                                                <div className='cursor-pointer'>
                                                    <div onClick={closeModal} className='bg-red w-[60px] h-[60px] flex justify-center items-center rounded-full mb-1'><No /></div>
                                                    <p className="text-lg font-normal">NO</p>
                                                </div>
                                                <div className='cursor-pointer'>
                                                    <div onClick={handelSteps} className='bg-green-200 w-[60px] h-[60px] flex justify-center items-center rounded-full mb-1'><Yes /></div>
                                                    <p className="text-lg font-normal">YES</p>
                                                </div>
                                               
                                            </div>
                                        </>
                                        :
                                        <>
                                            <Dialog.Title
                                                as="h3"
                                                className="hidden md:block text-[36px] font-bold leading-10 mb-6"
                                            >
                                                Aktivovať ročné <br /> predplatné
                                            </Dialog.Title>
                                            <Dialog.Title
                                                as="h3"
                                                className="md:hidden text-2xl font-bold leading-10 mb-4"
                                            >
                                                Aktivovať ročné predplatné
                                            </Dialog.Title>
                                            <p className="text-lg font-normal mb-6">
                                                Želáte si aktivovať plné predplatné na 12 mesiacov so žľavou 60€ za sumu 528€?
                                            </p>

                                            <div className='flex items-center justify-center gap-[55px]'>
                                                <div className='cursor-pointer'>
                                                    <div onClick={stepBack} className='bg-red w-[60px] h-[60px] flex justify-center items-center rounded-full mb-1'><No /></div>
                                                    <p className="text-lg font-normal">NO</p>
                                                </div>
                                                <div className='cursor-pointer'>
                                                    <div onClick={closeModal} className='bg-green-200 w-[60px] h-[60px] flex justify-center items-center rounded-full mb-1'><Yes /></div>
                                                    <p className="text-lg font-normal">YES</p>
                                                </div>
                                            </div>
                                        </>
                                    }

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}
