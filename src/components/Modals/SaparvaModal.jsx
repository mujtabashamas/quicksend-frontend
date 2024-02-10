import { Dialog, Transition } from '@headlessui/react'
import Close from '../../Icons/Close'
import { Fragment, useState } from 'react'
import Input from 'components/Input'
import Button from 'components/Button'
import { toast } from 'react-toastify';
import { addUsersToWorkspace } from '../../api/index';

export default function SapravaModal({ closeModal, isOpen }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (firstName.trim() === '') {
      toast.error('First name is required');
      return;
    }

    if (lastName.trim() === '') {
      toast.error('Last name is required');
      return;
    }

    if (email.trim() === '') {
      toast.error('Email is required');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email');
      return;
    }

    setLoading(true)
    addUsersToWorkspace({ firstName, lastName, email }).then((data) => {
      if (data) {
        setTimeout(() => {
          closeModal()
          setLoading(false)
          setFirstName('')
          setLastName('')
          setEmail('')
        }, 1000);
      }
    })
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
                    <form onSubmit={(e) => handleSubmit(e)} >
                      <Input placeholder='Meno . . .' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                      <Input placeholder='Priezvisko . . .' value={lastName} onChange={(e) => setLastName(e.target.value)} />
                      <Input placeholder='Email . . .' type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
                      <Button type='submit' color='gradient' className=' w-full'>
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
                          Vytvoriť účet
                        </span>
                      </Button>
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
