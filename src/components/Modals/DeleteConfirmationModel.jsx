import React, { useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'
import { toast } from 'react-toastify';
import TrashBin from 'Icons/TrashBin'

function DeleteConfirmationModel({ data, title, handleDelete }) {
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsOpen] = React.useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const result = await handleDelete(data);

        if (result) {
            setLoading(false)
            setIsOpen(false)
        }
        setLoading(false)
        setIsOpen(false)
    }

    return (
        <>
            <Button className='!border-none bg-[#DC0F19] text-white' onClick={() => setIsOpen(true)}>
                Remove Strategy
            </Button>
            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-[99999]" onClose={() => setIsOpen(false)}>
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
                                <Dialog.Panel className="w-full max-w-[470px] transform overflow-hidden rounded-3xl bg-white md:px-[69px] px-5 py-20 text-gray-500 text-center transition-all">
                                    <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={() => setIsOpen(false)} >
                                        <Close />
                                    </div>
                                    <Dialog.Title
                                        as="h3"
                                        className="text-[32px] md:text-4xl font-medium  mb-4"
                                    >
                                        Odstrániť
                                    </Dialog.Title>

                                    <p className="text-lg font-medium mb-4">
                                        {title}
                                    </p>
                                    <div className='flex flex-end gap-4'>
                                        <Button color='gradient' className='w-full' onClick={() => setIsOpen(false)}>Zrušiť</Button>
                                        <Button className='w-full bg-[#DC0F19] text-white' onClick={(e) => handleSubmit(e)}>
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
                                                Odstrániť
                                            </span>
                                        </Button>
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

export default DeleteConfirmationModel