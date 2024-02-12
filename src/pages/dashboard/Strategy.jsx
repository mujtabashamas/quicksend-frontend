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
 

    const category = [
        { id: 1, name: 'Pre kategóriu' },
        { id: 2, name: 'Pre kategóriu' },
        { id: 3, name: 'Pre kategóriu' },
        { id: 4, name: 'Pre kategóriu' },
        { id: 5, name: 'Pre kategóriu' },
        { id: 6, name: 'Pre kategóriu' },
    ]

    //swiper
    const array = [0, 0, 0, 0, 0, 0, 0]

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

    return (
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
                <h1 className='text-2xl font-semibold'><span className='md:hidden'>1. </span>Všetky maily stratégie</h1>

               

            </div>
            <div className='flex flex-col md:flex-row md:items-center md:justify-between'>
                <div className='flex flex-col md:flex-row md:items-center gap-3'>
                    <Input placeholder='Názov stratégie' className='w-full !mb-2 md:max-w-[280px]' />
                    <Dropdown array={category} className='mb-2 !w-[235px]' />
                </div>
                <Button color='gradient' className='hidden md:block  !px-12'>Uložiť stratégiu</Button>
            </div>
            <div className='my-5 w-full h-[1px] border border-gray-200'></div>
            <h2 className='text-xl font-semibold mb-5'>Vytvorte maily stratégie</h2>
            <div className='grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-10'>
                <Link to='/dashboard/create-email' className='relative bg-gradient-to-r from-indigo to-cyan   rounded-2xl w-[calc(100%+24px)] md:w-full h-[146px]'>
                    <div className='absolute inset-0 flex justify-center items-center' >
                        <Plus />
                    </div>
                </Link>

                {Data.map((item) => {
                    return (
                        <div className='hidden bg-gray-40 rounded-2xl w-full h-[146px] pt-2.5 pb-3 px-3 border-[3px] border-[#EEE] md:flex flex-col items-between justify-between'>
                            <div>
                                <div className='flex items-center justify-between'>
                                    <Message />
                                    <div className='flex items-center gap-2'>
                                        <Copy />
                                        <Close className='stroke-red w-5 h-5' />
                                    </div>
                                </div>
                                <h2 className='text-xs font-bold mt-2.5'>{item.title}</h2>
                            </div>
                            <div className='flex justify-between items-end'>
                                <Button size='small' className=' '>Upraviť Mail</Button>
                                <p className='text-xs font-medium'>{item.days} dní</p>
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
                    {Data.map((item, i) => (

                        (

                            <SwiperSlide className="" key={i} >

                                <div className='mt-4'>
                                    <div className=' bg-gray-40 rounded-2xl w-full h-[146px] pt-2.5 pb-3 px-3 border-[3px] border-[#EEE] md:hidden flex flex-col items-between justify-between'>
                                        <div>
                                            <div className='flex items-center justify-between'>
                                                <Message />
                                                <div className='flex items-center gap-2'>
                                                    <Copy />
                                                    <Close className='stroke-dark w-5 h-5' />
                                                </div>
                                            </div>
                                            <h2 className='text-xs font-bold mt-2.5'>{item.title}</h2>
                                        </div>
                                        <div className='flex justify-between items-end'>
                                            <Button size='small' className=' '>Upraviť Mail</Button>
                                            <p className='text-xs font-medium'>{item.days} dní</p>
                                        </div>

                                    </div>

                                </div>
                            </SwiperSlide>
                        )
                    ))}


                </Swiper>

            </div>

            <Button color='gradient' className=' md:hidden !px-12 mt-9 w-[207px]'>Uložiť stratégiu</Button>
        </div >
    )
}

export default Strategy