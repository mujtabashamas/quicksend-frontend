import Input from 'components/Input'
import BackArrow from '../../Icons/BackArrow'
import React, { useCallback, useEffect, useRef } from 'react'
import Dropdown from 'components/Dropdown'
import Button from 'components/Button'
import Plus from '../../Icons/Plus'
import Message from '../../Icons/Message'
import Close from '../../Icons/Close'
import Copy from '../../Icons/Copy'
import AddIcon from '../../Icons/AddIcon'
import Question from '../../Icons/Question'
import AI from '../../Icons/AI'
import AIGradient from '../../Icons/AIGradient'
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom"

import { useAppSelector, useAppDispatch } from '../../store';
import { updateStrategyTitle } from '../../features/userSlice';

import { toast } from 'react-toastify';
import { getCategories, addEmailStrategy, editEmailStrategy, getEmailStrategy, deleteEmailStrategy, removeEmailFromStrategy } from '../../api/index';
import Loader from 'components/Loader'
import { useNavigate, useParams } from 'react-router-dom';
import DeleteConfirmationModel from 'components/Modals/DeleteConfirmationModel'

const Data = [
    {
        title: 'Poslanie prezentácie spoločnosti',
        days: '7'
    },
    {
        title: 'Pripomenutie sa',
        days: '7'
    },
    {
        title: 'Poslanie zľavy na službu 10%',
        days: '14'
    },
    {
        title: 'Pripomenutie sa',
        days: '30'
    },
    {
        title: 'Pripomenutie sa',
        days: '60'
    },
    {
        title: 'Pripomenutie sa',
        days: '90'
    },
]
function Strategy() {

    const sliderRef = useRef(null);
    const [isAtBeginning, setIsAtBeginning] = React.useState(true);
    const [isAtEnd, setIsAtEnd] = React.useState(false);

    const handlePrev = useCallback(() => {

        if (!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev();
    }, []);

    const handleNext = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slideNext();
    }, []);


    const handleSlideChange = () => {
        if (sliderRef.current) {
            const swiper = sliderRef.current.swiper;
            setIsAtBeginning(swiper.isBeginning);
            setIsAtEnd(swiper.isEnd);
        }
    };

    const userData = useAppSelector((state) => state.userData);
    const [categories, setCategories] = React.useState([]);
    const [categoriesDropdown, setCategoriesDropdown] = React.useState([{ id: 0, name: 'Vyberte kategóriu' }]);
    const [stratogyName, setStratogyName] = React.useState('');
    const [category, setCategory] = React.useState(categoriesDropdown[0]);
    const [pageLoader, setPageLoader] = React.useState(true);
    const [loading, setLoading] = React.useState(false);

    const [strategy, setStrategy] = React.useState([]);
    const [strategyEmails, setStrategyEmails] = React.useState([]);
    const navigate = useNavigate();
    const { strategyId } = useParams();

    const getCat = async () => {
        const categories = await getCategories();
        if (categories) {
            setCategories(categories);
            const updatedCategoriesDropdown = [
                { id: 0, name: 'Vyberte kategóriu' },
                ...categories.map(res => ({ id: res._id, name: res.name })) // Response array
            ];
            setCategoriesDropdown(updatedCategoriesDropdown);
            setPageLoader(false);
        }
    }

    const dispatch = useAppDispatch();

    const fetchStrategyWithEmails = async () => {
        const response = await getEmailStrategy({ strategyId: strategyId });
        if (response) {
            console.log(response)
            setStrategy(response);
            setStratogyName(response.name);

            // Set Title on Navbar
            dispatch(updateStrategyTitle(response.name));

            // Emails
            setStrategyEmails(response.emailIds);
            console.log('emails', response.emailIds)

            // Get categories
            const categories = await getCategories();
            if (categories) {
                setCategories(categories);
                const updatedCategoriesDropdown = [
                    { id: 0, name: 'Vyberte kategóriu' },
                    ...categories.map(res => ({ id: res._id, name: res.name })) // Response array
                ];
                setCategoriesDropdown(updatedCategoriesDropdown);
            }
            // set selected category
            const cat = categories.find(cat => cat.name === response.category);
            if (cat) {
                setCategory({ id: cat._id, name: cat.name });
            }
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
                await fetchStrategyWithEmails();
            } else {
                setStratogyName('');
                setCategory(categoriesDropdown[0]);
                await getCat();
            }
        };

        fetchData();
    }, [strategyId, navigate]);

    const handleStrategySave = async (e) => {
        e.preventDefault();
        if (stratogyName.trim() === '') {
            toast.error('Stratogy Name is required');
            return;
        }
        if (category.id === 0) {
            toast.error('Category is required');
            return;
        }

        setLoading(true);
        // API call to save strategy
        if (strategyId) {
            const response = await editEmailStrategy({ strategyId: strategyId, name: stratogyName, category: category.name });
            if (response) {
                setLoading(false);
                navigate('/dashboard/strategy/' + response._id);
            }
        } else {
            const response = await addEmailStrategy({ name: stratogyName, category: category.name });
            if (response) {
                setLoading(false);
                navigate('/dashboard/strategy/' + response._id);
            }
        }
        setLoading(false);
    }

    const handleAddEmail = (e) => {
        e.preventDefault();
        if (strategyId === undefined) {
            toast.error('Please create a strategy first.');
            return;
        }
        navigate(`/dashboard/${strategyId}/create-email`);
    }

    const goToEditEmail = (e, emailId) => {
        e.preventDefault();
        navigate(`/dashboard/${strategyId}/create-email/${emailId}`);
    }

    const handleRemoveEmail = async (e, emailId) => {
        e.preventDefault();
        const response = await removeEmailFromStrategy({ _id: emailId });
        if (response) {
            setStrategyEmails(strategyEmails.filter(email => email._id !== emailId));
        }
    }

    const removeStrategy = async (data) => {
        const response = await deleteEmailStrategy({ strategyId: data._id });
        if (response) {
            navigate('/dashboard');
        }
    }

    return (
        <>
            {pageLoader ? (
                <div>loading...</div>
            ) : (
                <>
                    <div className='flex flex-col w-full mx-auto mt-3 md:mt-0 mb-8 md:mb-0'>
                        <div className='flex gap-3 items-center mb-10'>
                            <Link to='/dashboard'>
                                <BackArrow />
                            </Link>
                            <div className='hidden md:flex items-center'>
                                <div className='rounded-l-lg  bg-gray-50 text-sm md:text-xl px-3.5 py-2.5 font-normal'>
                                    Krok
                                </div>
                                <div className='rounded-r-lg bg-gray-300 px-3.5 py-2.5 text-sm md:text-xl font-normal '>
                                    <span className='text-gray-400'>1</span>
                                    <span className='text-[#999]'>/2</span>
                                </div>

                            </div>
                            <h1 className='text-2xl font-semibold'><span className='md:hidden'>1. </span>Emaily stratégie</h1>



                        </div>
                        <div className='flex flex-col md:flex-row md:items-center md:justify-between'>
                            <div className='flex flex-col md:flex-row md:items-center gap-3'>
                                <Input placeholder='Názov stratégie' className='w-full !mb-2 md:!mb-0 md:max-w-[280px]' value={stratogyName} onChange={(e) => setStratogyName(e.target.value)} />
                                <Dropdown array={categoriesDropdown} setValue={setCategory} getValue={category} className='mb-4 !w-[235px]' />
                            </div>
                            {
                                strategyId && (
                                    <DeleteConfirmationModel data={strategy} title='Naozaj chcete odstrániť stratégiu?' handleDelete={removeStrategy} />
                                )
                            }
                            <Button color='gradient' className='hidden md:block  !px-12'
                                onClick={(e) => handleStrategySave(e)}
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
                                    Uložiť stratégiu
                                </span>
                            </Button>
                        </div>
                        <div className='my-5 w-full h-[1px] border border-gray-200'></div>
                        <h2 className='text-xl font-semibold mb-5'>Vytvorte maily stratégie</h2>
                        <div className='grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-10'>
                            <Link onClick={(e) => handleAddEmail(e)} className='relative bg-gradient-to-r from-indigo to-cyan   rounded-2xl w-[calc(100%+24px)] md:w-full h-[146px]'>
                                <div className='absolute inset-0 flex justify-center items-center' >
                                    <Plus />
                                </div>
                            </Link>

                            {strategyEmails.map((item) => {
                                return (
                                    <div className='hidden bg-gray-40 rounded-2xl w-full h-[146px] pt-2.5 pb-3 px-3 border-[3px] border-[#EEE] md:flex flex-col items-between justify-between'>
                                        <div>
                                            <div className='flex items-center justify-between'>
                                                <Message />
                                                <div className='flex items-center gap-2'>
                                                    <Copy />
                                                    <span onClick={(e) => handleRemoveEmail(e, item._id)}>
                                                        <Close className='stroke-red w-5 h-5 cursor-pointer' />
                                                    </span>
                                                </div>
                                            </div>
                                            <h2 className='text-xs font-bold mt-2.5'>{item.subject}</h2>
                                        </div>
                                        <div className='flex justify-between items-end'>
                                            <Button size='small' className='' onClick={(e) => goToEditEmail(e, item._id)}>
                                                Upraviť Mail
                                            </Button>
                                            <p className='text-xs font-medium'>{item.shipInDays} dní</p>
                                        </div>

                                    </div>
                                )
                            })}

                        </div>

                        <div className='md:hidden min-w-0'>
                            <Swiper
                                ref={sliderRef}
                                onSlideChange={handleSlideChange}
                                pagination={{ clickable: true }}
                                spaceBetween={20}
                                slidesPerView="1.8"
                                loop={false}
                                direction='horizontal'
                                className=""
                            >
                                {strategyEmails.map((item, i) => (

                                    (

                                        <SwiperSlide className="" key={i} >

                                            <div className='mt-4'>
                                                <div className=' bg-gray-40 rounded-2xl w-full h-[146px] pt-2.5 pb-3 px-3 border-[3px] border-[#EEE] md:hidden flex flex-col items-between justify-between'>
                                                    <div>
                                                        <div className='flex items-center justify-between'>
                                                            <Message />
                                                            <div className='flex items-center gap-2'>
                                                                <Copy />
                                                                <span onClick={(e) => handleRemoveEmail(e, item._id)}>
                                                                    <Close className='stroke-dark w-5 h-5' />
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <h2 className='text-xs font-bold mt-2.5'>{item.subject}</h2>
                                                    </div>
                                                    <div className='flex justify-between items-end'>
                                                        <Button size='small' className='' onClick={(e) => goToEditEmail(e, item._id)}>Upraviť Mail</Button>
                                                        <p className='text-xs font-medium'>{item.shipInDays} dní</p>
                                                    </div>

                                                </div>

                                            </div>
                                        </SwiperSlide>
                                    )
                                ))}


                            </Swiper>

                        </div>

                        <Button color='gradient' className=' md:hidden !px-12 mt-9 w-[207px]' onClick={(e) => handleStrategySave(e)}>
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
                                Uložiť stratégiu
                            </span>
                        </Button>
                    </div >
                </>
            )}
        </>
    )
}

export default Strategy