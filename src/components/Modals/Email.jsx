import React, { useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'

function Email({ closeModal, isOpen }) {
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

    return (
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
                            <Dialog.Panel className="w-full max-w-[470px] transform overflow-hidden rounded-3xl bg-white px-5 md:px-[67px] py-10 md:py-[76px] text-gray-500 text-center align-middle transition-all">
                                <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={closeModal} >
                                    <Close />
                                </div>
                                {steps === 1 ?
                                    <>
                                        <Dialog.Title
                                            as="h3"
                                            className="text-[32px] md:text-4xl font-medium  mb-4"
                                        >
                                            Pridajte email
                                        </Dialog.Title>

                                        <p className="text-lg font-medium mb-4">
                                            Napíšte nový email odosielateľa                                        </p>
                                        <div className='flex flex-end gap-4'></div>
                                        <Input type='email' placeholder='Email' />
                                        <Button onClick={handelSteps} color='gradient' className='w-full'>Pridať</Button>

                                    </>
                                    :
                                    <>
                                      <Dialog.Title
                                            as="h3"
                                            className="text-[32px] md:text-4xl font-medium  mb-4"
                                        >
                                           Verifikácia E-Mailu
                                        </Dialog.Title>

                                        <p className="text-lg font-medium mb-4">
                                        Vložte kód z emailu pre overenie                                     </p>
                                        <div className='flex flex-end gap-4'></div>
                                        <Input placeholder='Overovací kód' />
                                        <Button onClick={closeModal} color='gradient' className='w-full'>Overiť</Button>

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

export default Email