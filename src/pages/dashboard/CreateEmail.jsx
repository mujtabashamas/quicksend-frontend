import React from 'react'
import { Link } from "react-router-dom"
import AddIcon from '../../Icons/AddIcon'
import AI from '../../Icons/AI'
import AIGradient from '../../Icons/AIGradient'
import BackArrow from '../../Icons/BackArrow'
import Button from 'components/Button'
import Input from 'components/Input'
import Dropdown from 'components/Dropdown'
import Copy from '../../Icons/Copy'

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

    return (
        <div className='flex flex-col w-full mx-auto mt-3 md:mt-0 pt-[1.5rem]'>
            <div className='flex gap-3 items-center mb-10'>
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

                <h1 className='text-2xl font-semibold'><span className='md:hidden'>2. </span>Napíšte email</h1>
                <p className='hidden bg-gradient-to-r from-indigo to-cyan rounded-lg text-white p-3 ml-9 md:flex gap-2 items-center'><Copy className='fill-white' /> Kopírovať vytvorené stratégie</p>

            </div>


            <div onClick={() => { setShow(true) }} className='md:hidden  bg-gradient-to-r from-indigo to-cyan  p-4 text-white border border-gray-500 flex flex-col justify-center items-center rounded-2xl mb-8'>
                <div className='flex gap-2 text-xl font-semibold'>
                    <AI />AI EMAIL
                </div>
                <h2 className='text-base font-semibold '>Napísať pomocou umelej inteligencie</h2>
            </div>


            <div className=' w-full md:pl-[105px]'>
                <Input className='  p-4 md:px-8 md:py-4 placeholder:text-sm rounded-[10px] bg-gray-40 border-none placeholder:!text-black text-black outline-none mb-4 max-w-[575px]' placeholder='Nadpis emailu . . . ' />
                <textarea rows={3} cols={55} placeholder='Text emailu . . .' className=' resize p-4 md:px-8 md:py-6 placeholder:text-sm rounded-[10px] bg-gray-40 border-none outline-none placeholder:text-black/50 text-black/50 focus:ring-1 focus:ring-gray-200 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0 mb-8' />
                <h2 className='text-xs rounded-[4px] font-semibold bg-black/10 p-1 w-[50px] mb-2'>Funkcie</h2>
                <div className='md:w-[500px] flex flex-col md:flex-row gap-4 md:gap-6 md:items-center justify-center px-8 py-5 md:py-6 rounded-xl border-2 border-dashed border-black/25 mb-11'>
                    {/* <div className='flex gap-2 px-2.5 py-2 bg-black/5 w-fit	 rounded-xl text-base font-semibold'>
                        <AddIcon />Pridať LOGO
                    </div> */}
                    <div className='flex gap-2  px-2.5 py-2 bg-black/5 w-fit	 rounded-xl text-base font-semibold'>
                        <AddIcon />Príloha
                    </div>
                    <div className=' px-2.5 py-2 bg-black/5 rounded-xl w-fit	 text-base font-semibold'>
                        {`< meno klienta >`}
                    </div>
                </div>


                <div className='flex flex-col md:flex-row items-center justify-between'>
                    <div className='flex flex-col md:flex-row items-center gap-5 md:gap-9'>
                        <h1 className='font-normal text-base'>Odoslať za <span className='bg-black/5 p-2.5 font-semibold rounded-xl'>0</span> dní</h1>
                        <Button color='gradient' className='px-[62px]'>Uložiť Email</Button>
                    </div>
                </div>


            </div>
            <FormLayout show={show} setShow={setShow} />

        </div>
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