import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'

export default function SapravaModal({ closeModal, isOpen }) {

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
                <Dialog.Panel className="w-full max-w-[933px] transform overflow-hidden rounded-3xl bg-white md:px-[61px] px-5 py-10 text-gray-500 text-center align-middle transition-all">
                  <div className=' absolute top-2 md:top-5 right-2 md:right-7 cursor-pointer' onClick={closeModal} >
                    <Close />
                  </div>
                  <Dialog.Title
                    as="h3"
                    className="text-2xl md:text-4xl font-medium mb-5 md:mb-6"
                  >
                    Pridať vášho obchodníka
                  </Dialog.Title>

                  <p className="text-sm md:text-2xl mb-5 md:mb-12">
                    Môžete do svojho účtu pridať obchodníka, ktorí bude môcť manažovať a vytvárať všetky stratégie tohto účtu.
                  </p>

                  <div className='max-w-[354px] mx-auto md:px-4'>
                    <p className='text-lg font-medium mb-4 text-left'>Vytvoriť používateľa</p>
                    <form>
                      <Input placeholder='Meno . . .' />
                      <Input placeholder='Priezvisko . . .' />
                      <Input placeholder='Email . . .' type='email' />
                      <Button type='submit' color='gradient' className=' w-full'>Vytvoriť účet</Button>
                    </form>
                  </div>
                  <p className='hidden md:block text-sm font-normal mt-6'>Cena za ďalší obchodnícky účet je + 5€ / mesiac</p>

                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}
