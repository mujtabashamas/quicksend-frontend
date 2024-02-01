import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'
import Dropdown from 'components/Dropdown'

const Den = [
    { id: 1, name: 'Pod projektom ' },
    { id: 2, name: 'Pod projektom ' },
    { id: 3, name: 'Pod projektom ' },
    { id: 4, name: 'Pod projektom ' },
    { id: 5, name: 'Pod projektom ' },
    { id: 6, name: 'Pod projektom ' },
  ]
export default function AddNewClient({ closeModalClient, isOpenClient }) {

    return (
        <>
            <Transition appear show={isOpenClient} as={Fragment}>
                <Dialog as="div" className="relative z-[99999]" onClose={closeModalClient}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-[#00000025]" />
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
                                <Dialog.Panel className="w-full max-w-[792px] transform overflow-hidden rounded-3xl bg-white md:px-[69px] px-5 py-10 text-gray-500 text-start transition-all">
                                    <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={closeModalClient} >
                                        <Close />
                                    </div>
                                    <Dialog.Title
                                        as="h3"
                                        className="text-2xl md:text-4xl font-medium mb-6 md:mb-9"
                                    >
                                        Vyhľadaný klient:
                                    </Dialog.Title>

                                    <p className="text-lg font-semibold mb-4 md:mb-5 ">
                                        Osobné údaje klienta
                                    </p>

                                    <div className='flex flex-col md:flex-row justify-between md:gap-6'>
                                        <div >
                                            <Input className='!w-[310px]' placeholder='Meno' />
                                            <Input className='!w-[310px]' placeholder='Priezvisko' />
                                            <Button color='gradient' className='hidden md:block  !border-none w-full' >Uložiť</Button>
                                        </div>
                                        <div >
                                            <Input className='!w-[310px]' placeholder='info@example.com' type='email' />
                                            <Dropdown className='!w-[310px]' array={Den}/>
                                        </div>
                                        <Button color='gradient' className=' md:hidden  !border-none w-full' >Uložiť</Button>

                                    </div>

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}

