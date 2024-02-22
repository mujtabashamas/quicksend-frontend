import React, { useEffect, useCallback, useState } from 'react'
import { Link } from "react-router-dom"
import AddIcon from '../../Icons/AddIcon'
import AI from '../../Icons/AI'
import AIGradient from '../../Icons/AIGradient'
import BackArrow from '../../Icons/BackArrow'
import Button from 'components/Button'
import Input from 'components/Input'
import Dropdown from 'components/Dropdown'
import Copy from '../../Icons/Copy'
import { useDropzone } from 'react-dropzone';

import { useAppSelector } from '../../store';

import { toast } from 'react-toastify';
import { getEmailStrategy, addEmailToStrategy } from '../../api/index';
import Loader from 'components/Loader'
import { useNavigate, useParams } from 'react-router-dom';

function CreateEmail() {

    const [show, setShow] = React.useState(false)

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 600) {
                setShow(true)
            }
            else {
                setShow(false)
            }
        };

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Call handler right away so state gets updated with initial window size
        handleResize();

        // Remove event listener on cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const userData = useAppSelector((state) => state.userData);
    const { strategyId } = useParams();
    const [strategy, setStrategy] = React.useState([]);
    const [subject, setSubject] = React.useState('');
    const [body, setBody] = React.useState('');
    const [attachments, setAttachments] = useState([]);
    const [shipInDays, setShipInDays] = useState(0);
    const [pageLoader, setPageLoader] = React.useState(true);
    const [loading, setLoading] = React.useState(false);

    const navigate = useNavigate();

    const fetchStrategy = async () => {
        const response = await getEmailStrategy({ strategyId: strategyId });
        if (response) {
            console.log(response)
            setStrategy(response);
            setPageLoader(false);
        } else {
            // If strategy is not found, redirect to strategy route
            navigate('/dashboard/strategy');
            setPageLoader(false);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            if (strategyId) {
                console.log(strategyId);
                await fetchStrategy();
            }
        };

        fetchData();
    }, [strategyId, navigate]);

    const convertBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);

            fileReader.onload = () => {
                resolve(fileReader.result);
            };

            fileReader.onerror = (error) => {
                reject(error);
            };
        });
    };

    const onDrop = useCallback(async (acceptedFiles) => {
        acceptedFiles.forEach(async (file) => {
            const base64 = await convertBase64(file);
            const newAttachment = {
                fileName: file.name,
                fileData: base64,
            };

            setAttachments((prevAttachments) => [...prevAttachments, newAttachment]);

            console.log('Attachments', newAttachment);
        });
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    const handleSaveEmail = async (e) => {
        e.preventDefault();

        // Check if subject and body are not empty
        if (subject.trim() === '') {
            toast.error('Subject is required');
            return;
        }

        if (body.trim() === '') {
            toast.error('Body is required');
            return;
        }

        setLoading(true);
        const response = await addEmailToStrategy({ strategyId: strategyId, subject: subject, body: body, attachments: attachments, shipInDays: shipInDays });

        if (response) {
            navigate(`/dashboard/strategy/${strategyId}`);
            setLoading(false);
        }
        setLoading(false);
    }

    return (
        <>
            {(userData.loading || pageLoader) && (
               <div>loading...</div>
            )}
            <div className='flex flex-col w-full mx-auto mt-3 md:mt-0 pt-[1.5rem]'>
                <div className='flex gap-3 items-center mb-5  w-full max-w-[730px] justify-between'>
                    <div className='flex gap-3 items-center '>
                    <Link to='/dashboard/strategy'>
                        <BackArrow />
                    </Link>
                    <div className='hidden md:flex items-center'>
                        <div className='rounded-l-lg  bg-gray-50 text-sm md:text-xl px-3.5 py-2.5 font-normal'>
                            Krok
                        </div>
                        <div className='rounded-r-lg bg-gray-300 px-3.5 py-2.5 text-sm md:text-xl font-normal '>
                            <span className='text-gray-400'>2</span>
                            <span className='text-[#999]'>/2</span>
                        </div>
                    </div>

                    <p className='text-2xl font-semibold'><span className='md:hidden'>2. </span>Napíšte email</p>
                    </div>
                    <p className='hidden bg-gradient-to-r from-indigo to-cyan rounded-lg text-white p-3 md:flex gap-2 items-center '><Copy className='fill-white ' /> Kopírovať vytvorené stratégie</p>

                </div>


                <div onClick={() => { setShow(true) }} className='md:hidden  bg-gradient-to-r from-indigo to-cyan  p-4 text-white border border-gray-500 flex flex-col justify-center items-center rounded-2xl mb-8'>
                    <div className='flex gap-2 text-xl font-semibold'>
                        <AI />AI EMAIL
                    </div>
                    <h2 className='text-base font-semibold '>Napísať pomocou umelej inteligencie</h2>
                </div>


                <div className=' w-full max-w-[1000px] md:px-[155px] pt-[50px]'>
                    <Input className='  p-4 md:px-8 md:py-4 placeholder:text-sm rounded-[10px] bg-gray-40 border-none placeholder:!text-black text-black outline-none mb-4 max-w-[575px]' placeholder='Nadpis emailu . . . ' value={subject} onChange={(e) => setSubject(e.target.value)} />
                    <textarea rows={3} cols={55} placeholder='Text emailu . . .' className=' resize p-4 md:px-8 md:py-6 placeholder:text-sm rounded-[10px] bg-gray-40 border-none outline-none placeholder:text-black/50 text-black/50 focus:ring-1 focus:ring-gray-200 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0 mb-8' value={body} onChange={(e) => setBody(e.target.value)}></textarea>
                    <h2 className='text-xs rounded-[4px] font-semibold bg-black/10 p-1 w-[50px] mb-2'>Funkcie</h2>
                    <div  {...getRootProps()} className={`md:max-w-[370px] w-auto flex flex-col md:flex-row gap-4 md:gap-6 md:items-center justify-center px-8 py-5 md:py-6 rounded-xl border-2 border-dashed border-black/25 mb-11 dropzone ${isDragActive ? 'active' : ''}`}>
                        {/* <div className='flex gap-2 px-2.5 py-2 bg-black/5 w-fit	 rounded-xl text-base font-semibold'>
                        <AddIcon />Pridať LOGO
                    </div> */}
                        <input {...getInputProps()} />
                        <div className='flex gap-2  px-2.5 py-2 bg-black/5 w-fit	 rounded-xl text-base font-semibold'>
                            <AddIcon />Príloha
                        </div>
                        <div className=' px-2.5 py-2 bg-black/5 rounded-xl w-fit	 text-base font-semibold'>
                            {`< meno klienta >`}
                        </div>
                    </div>


                    <div className='flex flex-col md:flex-row items-center justify-between'>
                        <div className='flex flex-col md:flex-row items-center gap-5 md:gap-9'>
                            <h1 className='font-normal text-base'>Odoslať za</h1>
                            <div className='flex  md:flex-row items-center gap-2'>
                                <input className='bg-black/5 p-2.5 font-semibold rounded-xl max-w-14' value={shipInDays} onChange={(e) => setShipInDays(e.target.value)} type='number' />
                                <div>dní</div>
                            </div>
                            <Button color='gradient' className='px-[62px]' onClick={(e) => handleSaveEmail(e)}>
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
                                    Uložiť Email
                                </span>
                            </Button>
                        </div>
                    </div>


                </div>
                <FormLayout show={show} setShow={setShow} />

            </div>
        </>
    )
}

export default CreateEmail



function FormLayout({ show, setShow }) {
    const typ = [
        { id: 1, name: 'Vyberte projekt ' },
        { id: 2, name: 'Vyberte projekt ' },
        { id: 3, name: 'Vyberte projekt ' },
        { id: 4, name: 'Vyberte projekt ' },
        { id: 5, name: 'Vyberte projekt ' },
        { id: 6, name: 'Vyberte projekt ' },
    ]
    const dizka = [
        { id: 1, name: 'Vyberte dĺžku mailu' },
        { id: 2, name: 'Vyberte dĺžku mailu' },
        { id: 3, name: 'Vyberte dĺžku mailu' },
        { id: 4, name: 'Vyberte dĺžku mailu' },
        { id: 5, name: 'Vyberte dĺžku mailu' },
        { id: 6, name: 'Vyberte dĺžku mailu' },
    ]
    const ton = [
        { id: 1, name: 'Vyberte tón mailu ' },
        { id: 2, name: 'Vyberte tón mailu ' },
        { id: 3, name: 'Vyberte tón mailu ' },
        { id: 4, name: 'Vyberte tón mailu ' },
        { id: 5, name: 'Vyberte tón mailu ' },
        { id: 6, name: 'Vyberte tón mailu ' },
    ]
    const jazky = [
        { id: 1, name: 'Vyberte jazyk mailu' },
        { id: 2, name: 'Vyberte jazyk mailu' },
        { id: 3, name: 'Vyberte jazyk mailu' },
        { id: 4, name: 'Vyberte jazyk mailu' },
        { id: 5, name: 'Vyberte jazyk mailu' },
        { id: 6, name: 'Vyberte jazyk mailu' },
    ]

    return (
        <div>
            {show &&
                <div onClick={() => { setShow(false) }} className='bg-black/25  fixed md:hidden top-0 left-0 w-full h-full z-[40] '>

                </div>}
            <div className={`${show ? ' mr-0  visible' : 'invisible -mr-[100%]'} fixed transition-all duration-300 font-poppins right-0 top-[50%] translate-y-[-50%] z-50  rounded-l-2xl bg-gradient-to-r from-indigo to-cyan   p-4 text-white border border-gray-500 border-right-0 max-h-[500px] md:max-h-[600px] overflow-auto max-w-[225px] shadow-xl5`}>
                <div className='flex gap-2.5 text-xl font-semibold'>
                    <AI />AI EMAIL
                </div>
                <h2 className='text-sm font-semibold mb-4.5'>Napísať pomocou <br />umelej inteligencie</h2>
                <div >
                    <div>
                        <label className='text-sm font-normal'>Vaša web stránka *</label>
                        <Input className='placeholder:text-gray-15 [box-shadow:0px_4px_4px_0px_rgba(0,_0,_0,_0.25)_inset] focus:[box-shadow:0px_4px_4px_0px_rgba(0,_0,_0,_0.25)_inset] transition-all duration-200 text-black !border-[1px] !border-black text-xs font-normal  focus:ring-0  !mb-2' placeholder='www. . . .' />
                    </div>
                    <div className='mb-2'>
                        <label className='text-sm font-normal'>Typ mailu *</label>
                        <Dropdown strategy={true} className='!shadow-xl5  !border !border-black' array={typ} />

                    </div>
                    <div className='mb-2'>
                        <label className='text-sm font-normal'>Dĺžka mailu *</label>
                        <Dropdown strategy={true} className='!shadow-xl5  !border !border-black' array={dizka} />
                    </div>
                    <div className='mb-2'>
                        <label className='text-sm font-normal'>Tón mailu *</label>
                        <Dropdown strategy={true} className='!shadow-xl5  !border !border-black' array={ton} />

                    </div>
                    <div className='mb-2'>
                        <label className='text-sm font-normal'>Jazyk mailu *</label>
                        <Dropdown strategy={true} className='!shadow-xl5  !border !border-black' array={jazky} />

                    </div>
                    <div>
                        <label className='text-sm font-normal'>Čo chcem dosiahnuť *</label>
                        <textarea rows={7} className='[box-shadow:0px_4px_4px_0px_rgba(0,_0,_0,_0.25)_inset] focus:[box-shadow:0px_4px_4px_0px_rgba(0,_0,_0,_0.25)_inset] transition-all duration-200 text-black !border-[1px] !border-black  focus:ring-0 placeholder:text-gray-15 p-2.5 rounded w-full h-full text-xs font-normal  shadow-xl5 ' placeholder='Chcem, aby tento email prinútil čitateľa k tomu, aby si dal spraviť web stránku od našej IT spoločnosti . . .' />
                    </div>
                    <button className='bg-white hidden md:flex items-center px-2 py-3 rounded-[10px] mt-2 w-full gap-2'>
                        <AIGradient />
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo to-cyan text-sm font-semibold font-poppins w-full justify-center  '> Vygenerovať email</span>
                    </button>

                    <button onClick={() => { setShow(false) }} className='bg-white md:hidden flex items-center px-2 py-3 rounded-[10px] mt-2 w-full gap-2'>
                        <AIGradient />
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo to-cyan text-sm font-semibold font-poppins w-full justify-center  '> Vygenerovať email</span>
                    </button>
                </div>
            </div>
        </div>
    )
}