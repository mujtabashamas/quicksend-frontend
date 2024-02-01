import React, { useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'

function EditModal({ isOpenEdit, closeModalEdit }) {
  return (
    <Transition appear show={isOpenEdit} as={Fragment}>
      <Dialog as="div" className="relative z-[99999]" onClose={()=>{}}>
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
                <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={()=>closeModalEdit()} >
                  <Close />
                </div>
                <Dialog.Title
                  as="h3"
                  className="text-[32px] md:text-4xl font-medium  mb-4"
                >
                  Odstrániť
                </Dialog.Title>

                <p className="text-lg font-medium mb-4">
                  Naozaj chcete odstrániť email?
                </p>
                {/* <Input placeholder='Email' type='email' /> */}
                <div className='flex flex-end gap-4'>
                <Button color='gradient' className='w-full'>Zrušiť</Button>
                <Button className='w-full bg-[#DC0F19] text-white' onClick={()=>closeModalEdit()}>Odstrániť</Button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default EditModal