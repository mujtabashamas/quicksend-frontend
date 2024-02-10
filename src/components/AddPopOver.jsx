import { Popover, Transition } from '@headlessui/react'
import Plus from '../Icons/Plus'
// import { ChevronDownIcon } from '@heroicons/react/20/solid'
import React, { Fragment, useRef } from 'react'
import Input from './Input'
import Dropdown from './Dropdown'
import Button from './Button'
import Edit from '../Icons/Edit'
import { Link } from "react-router-dom"
import Close from '../Icons/Close'
import { toast } from 'react-toastify';
import { getSenderEmails } from '../api/index';

const Den = [
    { id: 1, name: ' Email odosielateľa ' },
    { id: 2, name: 'Arlene ' },
    { id: 3, name: 'Devon ' },
    { id: 4, name: 'Tom ' },
    { id: 5, name: 'Tanya ' },
    { id: 6, name: 'Hellen ' },
]
export default function AddPopOver({ openPopUp }) {

    const [open, setOpen] = React.useState(false)
    const btnRef = useRef()

    const [senderEmails, setSenderEmails] = React.useState([])

    React.useEffect(() => {
        if (openPopUp) {

            btnRef.current.click()
        }

        getSenderEmails().then((data) => {
            if (data) {
                setSenderEmails(data)
                console.log('Sender Emails', data)
            }
        })
    }, [openPopUp])


    return (
        <div className="">
            <Popover className="relative" open={open}>
                {({ open }) => (
                    <>
                        <Popover.Button ref={btnRef} className=' relative bg-gradient-to-r from-indigo to-cyan  rounded-[10px]  w-[48px] h-[48px] outline-none border-none' >
                            <div className='absolute inset-0 flex justify-center items-center' onClick={() => setOpen(true)}>
                                <Plus className=' w-6 h-6' />
                            </div>
                        </Popover.Button>
                        <Transition
                            as={Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0 translate-y-1"
                            enterTo="opacity-100 translate-y-0"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100 translate-y-0"
                            leaveTo="opacity-0 translate-y-1"
                        >
                            <Popover.Panel className="absolute !left-[0px] bg-white z-10 mt-3 w-[344px] -translate-x-0 transform px-4 sm:px-0 lg:max-w-3xl">
                                {({ close }) => (
                                    <div className="overflow-x-hidden rounded-lg shadow-lg ring-1 ring-black/5">
                                        <div className="relative bg-white p-4">
                                            <div className='flex items-center justify-between mb-2.5'>
                                                <h2 className='text-lg font-medium '>Vytvorte novú kategóriu</h2>
                                                <div onClick={() => { setOpen(false); close() }} className=' cursor-pointer' >
                                                    <Close className='w-5 h-5' />
                                                </div>

                                            </div>
                                            <Input placeholder='Názov kategórie' />
                                            <div className='flex gap-2 items-center justify-between'>
                                                <Dropdown array={Den} className=' w-[220px] md:w-[260px] ' />
                                                <Link to='/dashboard/moje' className='relative bg-gray-90 rounded-[10px] block  w-[48px] h-[48px]'>
                                                    <div className='absolute inset-0 flex justify-center items-center' >
                                                        <Plus className='md:w-5 md:h-5 w-4 h-4' />
                                                    </div>
                                                </Link>
                                            </div>
                                            <div className='flex items-center gap-12 mt-5 justify-between'>
                                                <Button color='gradient' className='!border-none w-full'>Uložiť</Button>
                                                <Button className='bg-red !border-none w-full text-white' onClick={() => { setOpen(false); close() }}> Zrušiť</Button>

                                            </div>
                                        </div>
                                    </div>
                                )}
                            </Popover.Panel>
                        </Transition>
                    </>
                )}
            </Popover>
        </div>
    )
}

