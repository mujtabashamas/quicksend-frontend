import { Popover, Transition } from '@headlessui/react';
import Plus from '../Icons/Plus';
// import { ChevronDownIcon } from '@heroicons/react/20/solid'
import React, { Fragment, useEffect } from 'react';
import Input from './Input';
import Dropdown from './Dropdown';
import Button from './Button';
import Edit from '../Icons/Edit';
import { Link } from 'react-router-dom';
import Close from '../Icons/Close';
import { toast } from 'react-toastify';
import { getSenderEmails, editCategory, deleteCategory } from '../api/index';

const Den = [
  { id: 1, name: ' Email odosielateľa ' },
  { id: 2, name: 'Arlene ' },
  { id: 3, name: 'Devon ' },
  { id: 4, name: 'Tom ' },
  { id: 5, name: 'Tanya ' },
  { id: 6, name: 'Hellen ' },
];
export default function PopOver({ data, refreshCategories, setRefreshCategories, emailsOfSender }) {
  const [senderEmails, setSenderEmails] = React.useState([]);
  const [senderEmailsDropdown, setSenderEmailsDropdown] = React.useState([
    { id: 0, name: 'Email odosielateľa' },
  ]);
  const [categoryName, setCategoryName] = React.useState('');
  const [senderEmail, setSenderEmail] = React.useState(senderEmailsDropdown[0]);
  const [loading, setLoading] = React.useState(false);
  const [loadingOnDelete, setLoadingOnDelete] = React.useState(false);

  useEffect(() => {
    if (emailsOfSender) {
      setSenderEmails(emailsOfSender);
      const updatedSenderEmailsDropdown = [
        { id: 0, name: 'Email odosielateľa' },
        ...emailsOfSender.map((res) => ({ id: res._id, name: res.address })), // Response array
      ];
      setSenderEmailsDropdown(updatedSenderEmailsDropdown);

      if (data) {
        setCategoryName(data.name);
        const SE = updatedSenderEmailsDropdown.find(
          (se) => se.name === data.senderEmail
        );
        if (SE) setSenderEmail(SE);
        // setSenderEmail(SE);
        // console.log(SE);
      }
    }

  }, [emailsOfSender]);

  const handleCategorySave = async (e) => {
    e.preventDefault();

    if (categoryName.trim() === '') {
      toast.error('Category Name is required');
      return;
    }

    if (senderEmail.id === 0) {
      toast.error('Sender Email is required');
      return;
    }

    console.log(categoryName);
    console.log(senderEmail.name);

    setLoading(true);
    // API call to save category
    const response = await editCategory({
      categoryId: data._id,
      name: categoryName,
      senderEmail: senderEmail.name,
    })
    if (response) {
      setLoading(false);
      setRefreshCategories(!refreshCategories);
      close();
    }
    setLoading(false);
    close();
  };

  const handleDeleteCategory = async (e) => {
    e.preventDefault();
    setLoadingOnDelete(true);
    const response = await deleteCategory({ categoryId: data._id });
    if (response) {
      setLoadingOnDelete(false);
      setRefreshCategories(!refreshCategories);
      close();
    }
    setLoadingOnDelete(false);
    close();
  };

  return (
    <div className='px-1 md:px-2'>
      <Popover className='relative'>
        {({ open }) => (
          <>
            <Popover.Button className='py-1 md:my-2.5  outline-none border-none'>
              <Edit className='h-5 w-5' />
            </Popover.Button>
            <Transition
              as={Fragment}
              enter='transition ease-out duration-200'
              enterFrom='opacity-0 translate-y-1'
              enterTo='opacity-100 translate-y-0'
              leave='transition ease-in duration-150'
              leaveFrom='opacity-100 translate-y-0'
              leaveTo='opacity-0 translate-y-1'
            >
              <Popover.Panel className='absolute -left-[150px] md:-right-[60px] bg-white md:left-[-200px] z-10 mt-3 w-[344px] -translate-x-0 transform px-4 sm:px-0 lg:max-w-3xl'>
                {({ close }) => (
                  <div className='overflow-x-hidden rounded-lg shadow-lg ring-1 ring-black/5'>
                    <div className='relative bg-white p-4'>
                      <div className='flex items-center justify-between mb-2.5'>
                        <h2 className='text-lg font-medium'>
                          Upravte kategóriu
                        </h2>
                        <div
                          onClick={() => close()}
                          className=' cursor-pointer'
                        >
                          <Close className='w-5 h-5' />
                        </div>
                      </div>

                      <Input
                        placeholder='Názov kategórie'
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                      />
                      <div className='flex gap-2 items-center justify-between'>
                        <Dropdown
                          array={senderEmailsDropdown}
                          setValue={setSenderEmail}
                          getValue={senderEmail}
                          className=' w-[220px] md:w-[260px] '
                        />
                        <Link
                          to='/dashboard/moje'
                          className='relative bg-gray-90 rounded-[10px] w-8 md:w-[48px] h-8 md:h-[48px]'
                        >
                          <div className='absolute inset-0 flex justify-center items-center'>
                            <Plus className='md:w-5 md:h-5 w-4 h-4' />
                          </div>
                        </Link>
                      </div>
                      <div className='flex items-center gap-12 mt-5 justify-between'>
                        <Button
                          className='bg-red !border-none w-full text-white'
                          onClick={(e) => handleDeleteCategory(e)}
                        >
                          <span className='flex flex-row justify-center gap-2'>
                            {loadingOnDelete && (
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
                            Zrušiť
                          </span>
                        </Button>

                        <Button
                          color='gradient'
                          className=' !border-none w-full'
                          onClick={(e) => handleCategorySave(e)}
                        >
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
                            Uložiť
                          </span>
                        </Button>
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
  );
}
