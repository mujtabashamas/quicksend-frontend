import TrashBin from '../../Icons/TrashBin'
import Check from '../../Icons/Check'
import React from 'react'
import Button from 'components/Button'
import SapravaModal from 'components/Modals/SaparvaModal'
import EditModal from 'components/Modals/EditModal'
import { toast } from 'react-toastify';
import { getWorkspaceUsers, removeUserFromWorkspace } from '../../api/index';
import Loader from 'components/Loader'

function Saprava() {
    const [isOpen, setIsOpen] = React.useState(false)
    const [refresh, setRefresh] = React.useState(false)

    function closeModal() {
        setIsOpen(false)
    }

    function openModal() {
        setIsOpen(true)
    }

    const [users, setUsers] = React.useState([])
    const [pageLoader, setPageLoader] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            const result = await getWorkspaceUsers();
            if (result) {
                setUsers(result);
                setPageLoader(false);
            }

        }

        fetchData();
    }, [isOpen, refresh])

    const handleDelete = async (data) => {

        const result = await removeUserFromWorkspace(data);
        setRefresh(!refresh)
        return result;
    }
    const roles = {
        "director": "RIADITEĽ",
        "merchant": "OBCHODNÍK"
    }

    return (
        <>
            {pageLoader ?
                <div>loading...</div>
                :
                <div className=' text-gray-400 max-w-[920px] w-full mx-auto pt-7 md:pt-[76px]'>
                    <h1 className='text-[32px] md:text-4xl leading-10 font-medium mb-5 md:mb-6'>Správa používateľov Vášho účtu</h1>
                    <div className='mb-5 md:hidden'>
                        <Button color='gradient' onClick={openModal} className=' w-full'>Pridať používateľa</Button>
                    </div>
                    <div className='flex gap-2 items-center mb-6 text-2xl  font-medium'><Check /> Aktívni používatelia</div>

                    <div className='hidden md:block mb-3'>
                        <table className="table-auto w-full text-left  border-separate border-spacing-y-2">
                            <thead>
                                <tr className='py-2.5' >
                                    <th className="text-base font-medium uppercase ">Meno</th>
                                    <th className="text-base font-medium uppercase ">Email</th>
                                    <th className="text-base font-medium uppercase ">Pridaný dňa</th>
                                    <th className="text-base font-medium uppercase "></th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, index) => (
                                    <tr key={index} className='bg-gray-50 align-bottom'>
                                        <td className="border-[3px] rounded-l-lg border-cyan border-y-0 border-r-0 text-base font-normal  px-4 py-2 flex flex-col items-start">
                                            <span className='text-[10px] uppercase font-semibold text-cyan'>{roles[user.role]}</span>
                                            <span>{`${user.firstName} ${user.lastName}`}</span>
                                        </td>
                                        <td className="text-base font-normal py-2 ">{user.email}</td>
                                        <td className="text-base font-normal py-2 ">{new Date(user.createdAt).toLocaleDateString()}</td>
                                        <td className="text-base font-normal px-4 py-2 rounded-r-lg align-middle ">
                                            <EditModal data={user} handleDelete={handleDelete} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {users.map((user, index) => (
                        <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan flex items-center justify-between'>
                            <div>
                                <p className='text-[10px] text-cyan font-semibold'>{roles[user.role]}</p>
                                <p className='text-base font-medium mb-2.5'>{`${user.firstName} ${user.lastName}`}</p>
                                <p className='text-base font-normal'>{user.email}</p>
                                <p className='text-base font-normal'>{new Date(user.createdAt).toLocaleDateString()}</p>
                            </div>
                            <EditModal data={user} handleDelete={handleDelete} />
                        </div>
                    ))}

                    <div className='hidden md:block'>
                        <Button color='gradient' onClick={openModal} className=''>Pridať používateľa</Button>
                    </div>
                    <SapravaModal closeModal={closeModal} isOpen={isOpen} />

                </div >
            }
        </>
    );
}

export default Saprava;
