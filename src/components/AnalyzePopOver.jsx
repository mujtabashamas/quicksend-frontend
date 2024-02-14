import { Popover, Transition } from '@headlessui/react'
import React, { Fragment } from 'react'

import HorizontalDotsIcon from '../Icons/HorizontalIcon'
import TrashIcon from '../Icons/TrashIcon'
import Export from '../Icons/Export'

import { toast } from 'react-toastify';
import { deactivateTasks } from '../api/index';

export default function AnalyzePopOver({ active, taskIds }) {

    const handleDeactivate = async (e) => {
        e.preventDefault()
        if (taskIds.length === 0) {
            toast.error('You have not selected any tasks to deactivate')
            return
        }
        await deactivateTasks(taskIds);
    }
    return (
        <div className="px-1 md:px-4">
            <Popover className="relative">
                {({ open }) => (
                    <>
                        <Popover.Button className='py-1 md:my-2.5 outline-none border-none' >
                            <HorizontalDotsIcon />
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
                            <Popover.Panel className="absolute left-1/2 z-10   -translate-x-[85%] transform px-4 sm:px-0 lg:max-w-3xl">
                                <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5">
                                    {active ?
                                        <div className="relative w-[143px] cursor-pointer bg-white p-2">
                                            <div className='flex items-center gap-2 px-1.5 py-2 bg-[#EEE] rounded-lg' onClick={(e) => handleDeactivate(e)}>
                                                <div className='bg-red w-2 h-2 rounded-full'></div>
                                                <p className='text-base font-normal'> Deaktivovať</p>
                                            </div>
                                        </div>
                                        :
                                        <div className="relative cursor-pointer w-[161px] bg-white p-2">
                                            <div className='flex items-center gap-2 px-1.5 py-2 bg-[#EEE] rounded-lg'>
                                                <Export />
                                                <p className='text-base font-normal'> Export mailov</p>
                                            </div>
                                        </div>
                                    }
                                </div>
                            </Popover.Panel>
                        </Transition>
                    </>
                )}
            </Popover>
        </div>
    )
}

