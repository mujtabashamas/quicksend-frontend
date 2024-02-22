import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import React, { Fragment, useEffect, useState } from 'react'
import AddPopOver from 'components/AddPopOver'
import Plus from 'Icons/Plus'
import Edit from 'Icons/Edit'
import PopOver from 'components/PopOver'
import VerifyEmail from './VerifyEmail'
import VerifyDomain from './VerifyDomain'
import EditModal from './EditModal'

export default function EditStrategyEmailModel({ senderEmail, handleDelete }) {

  const [openModel, setOpenModel] = React.useState(false);
  return (
    <>
      <span onClick={() => setOpenModel(true)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34" fill="none">
          <path d="M19.896 12.7634L21.1978 14.0652L8.3779 26.8851H7.0761V25.5833L19.896 12.7634ZM24.99 4.24512C24.6363 4.24512 24.2684 4.38662 23.9995 4.65547L21.4101 7.24492L26.7163 12.5512L29.3058 9.96172C29.8576 9.40987 29.8576 8.51842 29.3058 7.96657L25.9947 4.65547C25.7117 4.37247 25.3579 4.24512 24.99 4.24512ZM19.896 8.75897L4.24609 24.4089V29.7151H9.55235L25.2023 14.0652L19.896 8.75897Z" fill="black" />
        </svg>
      </span>
      <Transition appear show={openModel} as={Fragment}>
        <Dialog as="div" className="relative z-[99999]" onClose={() => setOpenModel(false)}>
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
                  <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={() => setOpenModel(false)} >
                    <Close />
                  </div>
                  <Dialog.Title
                    as="h3"
                    className="text-base text-left font-semibold mb-6"
                  >
                    Edit Strategy Email
                  </Dialog.Title>

                  <div className='flex gap-2 justify-center items-center'>
                    {senderEmail.verified ? null : (
                      <VerifyEmail data={senderEmail} />
                    )}
                    {senderEmail.domainVerified ? null : (
                      <VerifyDomain data={senderEmail} />
                    )}
                    <EditModal
                      data={senderEmail}
                      handleDelete={handleDelete}
                    />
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
