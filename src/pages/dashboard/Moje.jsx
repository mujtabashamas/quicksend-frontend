import Edit from '../../Icons/Edit'
import Check from '../../Icons/Check'
import Button from 'components/Button'
import React from 'react'
import Email from 'components/Modals/Email'
import EditModal from 'components/Modals/EditModal'
import TrashBin from '../../Icons/TrashBin'
import { toast } from 'react-toastify';
import { getSenderEmails, removeSenderEmail } from '../../api/index';
import Loader from 'components/Loader'
import VerifyDomain from 'components/Modals/VerifyDomain'
import VerifyEmail from 'components/Modals/VerifyEmail'

function Moje() {
    const [isOpen, setIsOpen] = React.useState(false)

    function closeModal() {
        setIsOpen(false)
    }

    function openModal() {
        setIsOpen(true)
    }
    const [isOpenEdit, setIsOpenEdit] = React.useState(false)

    function closeModalEdit() {
        setIsOpenEdit(false)
    }

    function openModalEdit() {
        setIsOpenEdit(true)
    }

    const [isOpenVerifyEmail, setIsOpenVerifyEmail] = React.useState(false)

    function openModelVerifyEmail() {
        setIsOpenVerifyEmail(true)
    }

    function closeModelVerifyEmail() {
        setIsOpenVerifyEmail(false)
    }

    const [isOpenVerifyDomain, setIsOpenVerifyDomain] = React.useState(false)

    function openModelVerifyDomain() {
        setIsOpenVerifyDomain(true)
    }

    function closeModelVerifyDomain() {
        setIsOpenVerifyDomain(false)
    }

    const [senderEmails, setSenderEmails] = React.useState([]);
    const [pageLoader, setPageLoader] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            const result = await getSenderEmails();
            if (result) {
                console.log('Emails', result)
                setSenderEmails(result);
                setPageLoader(false);
            }
        }

        fetchData();

    }, [])

    const handleDelete = async (data) => {
        const result = await removeSenderEmail(data);
        if (result) {
            closeModalEdit();
        }
    }

    return (
        <>
            {pageLoader ?
                <Loader />
                :
                <div className='text-gray-400 max-w-[920px] mx-auto w-full pt-4 md:pt-[76px]'>
                    <h1 className='text-[32px] md:text-4xl font-medium mb-5 md:mb-6'>Správa mojich emailov</h1>
                    <div className='mb-5 md:hidden'>
                        <Button color='gradient' onClick={openModal} className=' w-full'>Pridať používateľa</Button>
                    </div>
                    <div className='flex gap-2 items-center mb-6 text-2xl font-medium'><Check /> Aktívne emaily {'(Odosielateľ)'} </div>
                    <div className='mb-4 hidden md:block'>
                        <table className=" w-full text-left border-separate border-spacing-y-2">
                            <thead>
                                <tr className='pt-2.5 '>
                                    <th className="text-base font-medium  ">EMAIL</th>
                                    <th className="text-base font-medium  ">PRIDELENÝ POD</th>
                                    <th className="text-base font-medium  "></th>
                                </tr>
                            </thead>
                            <tbody className='border-spacing-2 align-bottom'>
                                {senderEmails.map((senderEmail, index) => (
                                    <tr key={index} className='bg-gray-50 '>
                                        <td className="text-base font-normal border-[3px] border-cyan border-y-0 border-r-0 rounded-l-lg px-4 py-2 flex flex-col items-start">
                                            <span className='text-[10px] font-semibold text-cyan'> AKTÍVNY EMAIL</span>
                                            <span>{senderEmail.address}</span>
                                        </td>
                                        <td className="text-base font-normal py-2">{senderEmail.category}</td>
                                        <td className="text-base font-normal rounded-r-lg px-4 py-2 align-middle">
                                            {
                                                senderEmail.verified ? null :
                                                    <>
                                                        <div onClick={openModelVerifyEmail}><button>Verify Email</button></div>
                                                        <VerifyEmail closeModal={closeModelVerifyEmail} isOpen={isOpenVerifyEmail} data={senderEmail} />
                                                    </>
                                            }
                                            {
                                                senderEmail.domainVerified ? null :
                                                    <>
                                                        <div onClick={openModelVerifyDomain}> <Edit className='cursor-pointer mx-auto mr-0' /> </div>
                                                        <VerifyDomain isOpen={isOpenVerifyDomain} closeModal={closeModelVerifyDomain} data={senderEmail} />
                                                    </>
                                            }
                                            <div onClick={openModalEdit}> <TrashBin className='cursor-pointer mx-auto mr-0' /> </div>
                                            <EditModal isOpenEdit={isOpenEdit} closeModalEdit={closeModalEdit} data={senderEmail} handleDelete={handleDelete} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>


                    </div>

                    <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan flex items-center justify-between gap-4'>

                        <div className='w-full'>
                            <p className='text-[10px] text-cyan font-semibold'>AKTÍVNY EMAIL</p>
                            <div className='flex justify-between items-center'>
                                <p className='text-base font-medium '>info@example.com</p>
                                <p className='text-gray-90'>ExampleCo</p>
                            </div>
                        </div>
                        <Edit />

                    </div>
                    <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan flex items-center justify-between gap-4'>

                        <div className='w-full'>
                            <p className='text-[10px] text-cyan font-semibold'>AKTÍVNY EMAIL</p>
                            <div className='flex justify-between items-center'>
                                <p className='text-base font-medium '>admin@example.com</p>
                                <p className='text-gray-90'>ExampleCo</p>
                            </div>
                        </div>
                        <Edit />

                    </div>
                    <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan flex items-center justify-between gap-4'>

                        <div className='w-full'>
                            <p className='text-[10px] text-cyan font-semibold'>AKTÍVNY EMAIL</p>
                            <div className='flex justify-between items-center'>
                                <p className='text-base font-medium '>manager@example.com</p>
                                <p className='text-gray-90'>ExampleCo</p>
                            </div>
                        </div>
                        <Edit />

                    </div>


                    <div className='hidden md:block'>
                        <Button color='gradient' onClick={openModal} className=' px-[55px]'>Pridať email </Button>
                    </div>
                    <Email closeModal={closeModal} isOpen={isOpen} />
                </div>
            }
        </>
    )
}

export default Moje