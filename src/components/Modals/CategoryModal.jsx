import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import React, { Fragment, useEffect, useState } from 'react'
import AddPopOver from 'components/AddPopOver'
import Plus from 'Icons/Plus'
import Edit from 'Icons/Edit'

export default function CategoryModal({ closeModalCategory, isOpenCategory }) {

  const [selects, setSelects] = React.useState('Všetko');

  function handleSelects(selectsType) {
    setSelects(selectsType);
  }

  function handleAddPopup() {
    closeModalCategory(true);
  }

  return (
    <>
      <Transition appear show={isOpenCategory} as={Fragment}>
        <Dialog as="div" className="relative z-[99999]" onClose={closeModalCategory}>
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
                <Dialog.Panel className="w-full max-w-[760px] transform overflow-auto rounded-2xl bg-white p-5 text-gray-500 text-center align-middle transition-all">
                  <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={closeModalCategory} >
                    <Close />
                  </div>
                  <Dialog.Title
                    as="h3"
                    className="text-base text-left font-semibold mb-6"
                  >
                    Zvoliť kategóriu
                  </Dialog.Title>

                  <div className='flex items-center overflow-auto gap-3 flex-wrap'>
                    {/* <div className=' relative bg-gradient-to-r from-indigo to-cyan  rounded-[10px]  w-[48px] h-[48px] outline-none border-none' onClick={() => {
                      handleAddPopup()
                    }} >
                      <div className='absolute inset-0 flex justify-center items-center' >
                        <Plus className=' w-6 h-6' />
                      </div>
                    </div> */}
                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('Všetko')} className={`${selects === 'Všetko' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>Všetko </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>

                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('GCHAT')} className={`${selects === 'GCHAT' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>GCHAT </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>

                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('InClub')} className={`${selects === 'InClub' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>InClub </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>

                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('Shop')} className={`${selects === 'Shop' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>Shop </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>
                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('ExampleCo')} className={`${selects === 'ExampleCo' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>ExampleCo </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>
                    <div className='cursor-pointer font-poppins text-base font-semibold flex items-center gap-2'>
                      <div onClick={() => handleSelects('BanerHub')} className={`${selects === 'BanerHub' && 'gradient-box before:!-m-1  h-full'} `} >
                        <p className={`rounded-[5px] px-5 py-2 text-black bg-gray-40 text-center`}>BanerHub </p>
                      </div>
                      <div onClick={() => {
                        handleAddPopup()
                      }} ><Edit className='w-5 h-5' /></div>
                    </div>
                  </div>

                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition >
    </>
  )
}
