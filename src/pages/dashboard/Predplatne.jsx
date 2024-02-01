import Button from 'components/Button'
import Calender from '../../Icons/Calender'
import React from 'react'
import Aktivne from 'components/Modals/Aktivne'

function Predplatne() {
    const [isOpen, setIsOpen] = React.useState(false)

    function closeModal() {
        setIsOpen(false)
    }

    function openModal() {
        setIsOpen(true)
    }
    return (
        <div className='text-gray-400 max-w-[920px] w-full mx-auto pt-4 md:pt-[76px] pb-8'>
            <h1 className='text-[32px] md:text-4xl font-medium mb-6'>Aktívne predplatné</h1>

            <div className='bg-gray-50 flex gap-2 flex-col md:flex-row md:justify-between md:items-center px-4 py-2 md:p-4  mb-5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan'>
                <p className='text-base md:text-[22px] font-medium'>Quick<span className='md:bg-gradient-to-r md:from-indigo md:to-cyan md:text-transparent md:bg-clip-text'>Send</span> na skúšku</p>
                <p className='flex items-center gap-2 text-xs md:text-base  font-medium'><Calender /> 19.11.2023 12:45 - 26.11.2023 12:45</p>
            </div>

            <div className='flex items-center justify-center mb-6 md:mb-12'>
                <Button color='gradient' onClick={openModal} className=' w-full md:max-w-[200px]'>Aktivovať predplatné</Button>
                <Aktivne closeModal={closeModal} isOpen={isOpen} />
            </div>

            <h2 className='text-2xl md:text-[30px] font-medium mb-2.5 md:mb-6'>Nasledujúca platba</h2>
            <div className='hidden md:block mb-12'>
                <table className="table-auto w-full text-left border-separate border-spacing-y-2">
                    <thead>
                        <tr className=' py-2.5'>
                            <th className="text-base font-medium">Názov</th>
                            <th className="text-base font-medium">Dátum</th>
                            <th className="text-base font-medium">Cena</th>
                            <th className="text-base font-medium">Typ platby</th>
                            <th className="text-base font-medium"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='bg-gray-50  '>
                            <td className="text-base font-normal border-[3px] rounded-l-lg border-cyan border-y-0 border-r-0 px-4 py-2 ">Mesačné predplatné </td>
                            <td className="text-base font-normal py-2">26.11.2023</td>
                            <td className="text-base font-normal py-2">39.00 eur</td>
                            <td className="text-base font-normal py-2">Platba kartou</td>
                            <td className="text-base font-normal rounded-r-lg px-4 py-2">
                                <Button className='bg-red text-white w-full'>Zrušiť predplatné</Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan'>
                <h2 className='text-base font-medium'>Mesačné predplatné</h2>
                <div className='grid grid-cols-2 '>
                    <div>
                        <p className='text-sm font-medium'>Dátum</p>
                        <p className='text-sm font-medium'>Cena</p>
                        <p className='text-sm font-medium'>Typ platby</p>
                    </div>
                    <div>
                        <p className='text-sm font-normal'>26.11.2023</p>
                        <p className='text-sm font-normal'>39.00 eur</p>
                        <p className='text-sm font-normal'>Platba kartou</p>
                    </div>
                </div>
            </div>
            <div className='md:hidden mb-6'>
                <Button className='bg-red text-white w-full'>Zrušiť predplatné</Button>
            </div>

            <h2 className='text-2xl md:text-[30px] font-medium mb-2.5 md:mb-6'>História platieb</h2>
            <div className='hidden md:block mb-12'>
            <table className="table-auto w-full text-left border-separate border-spacing-y-2">
                    <thead>
                    <tr className=' py-2.5'>
                            <th className="text-base font-medium ">Názov</th>
                            <th className="text-base font-medium ">Dátum</th>
                            <th className="text-base font-medium ">Cena</th>
                            <th className="text-base font-medium">Typ platby</th>
                            <th className="text-base font-medium">Stav</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='bg-gray-50 '>
                            <td className="text-base font-normal border-[3px] rounded-l-lg border-cyan border-y-0 border-r-0 px-4 py-2 ">Mesačné predplatné <br />so skúšobnou dobou 14 dní </td>
                            <td className="text-base font-normal py-2">19.11.2023</td>
                            <td className="text-base font-normal py-2">00.00 eur</td>
                            <td className="text-base font-normal py-2">Platba kartou</td>
                            <td className="text-base font-normal rounded-r-lg  px-4 py-2">Autorizované </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='md:hidden bg-gray-50 px-4 py-2 mb-2.5 rounded-lg border-[3px] border-y-0 border-r-0 border-cyan'>
                <h2 className='text-base font-medium pr-3'>Mesačné predplatné so skúšobnou dobou 14 dní</h2>
                <div className='grid grid-cols-2 '>
                    <div>
                        <p className='text-sm font-medium'>Dátum</p>
                        <p className='text-sm font-medium'>Cena</p>
                        <p className='text-sm font-medium'>Typ platby</p>
                        <p className='text-sm font-medium'>Stav</p>
                    </div>
                    <div>
                        <p className='text-sm font-normal'>19.11.2023</p>
                        <p className='text-sm font-normal'>0.00 eur</p>
                        <p className='text-sm font-normal'>Platba kartou</p>
                        <p className='text-sm font-normal'>Autorizované</p>
                    </div>
                </div>
            </div>

            
        </div >


    )
}

export default Predplatne