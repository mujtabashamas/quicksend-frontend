import Button from 'components/Button'
import Input from 'components/Input'
import React from 'react'

function Support() {
    return (
            <div className='text-gray-400 max-w-[920px] w-full mx-auto pt-4 md:py-[70px]'>
               
                <h1 className='text-xl font-semibold mb-6 md:hidden'>Podpora</h1>
                <h1 className='text-[32px] md:text-4xl font-medium mb-8 md:mb-5'>Kontaktný formulár</h1>
                <p className='text-lg font-normal  mb-7 md:mb-6 '>Ďakujeme, že nám pomáhate zlepšovať službu QuickSend. Ak máte technické problémy alebo otázky týkajúce sa
                    samotnej služby, najprv si, prosím, pozrite <span className='text-cyan'> často kladené otázky</span>. Je dosť možné, že Vaša otázka je tam už
                    zodpovedaná.</p>

                <p className='text-lg font-bold mb-5 md:mb-6 '>Aby sme Vám dokázali čo najlepšie pomôcť, poskytnite nám, prosím, čo najúplnejšie údaje a opis problému.</p>

                <p className='text-lg font-normal mb-5 md:mb-6 '>Berte, prosím, na vedomie, že Vaše otázky nie sú spracovávané strojovo. Odpovede odosielame vždy v
                    najkratšom možnom čase, v tejto chvíli však vybavujeme otázky zákazníkov, ktorí nás kontaktovali pred Vami.</p>

                <p className='text-lg font-normal mb-5 md:mb-9'>Na neslušné, hrubé a vulgárne e-maily nebudeme nijako reagovať. Ďakujeme za pochopenie.</p>

                <p className='text-lg font-normal mb-[50px] md:mb-9'>Odoslaním formulára beriete na vedomie <span className='text-cyan'>Informácie o spracovaní osobných údajov.</span></p>

                <form>
                    <Input type='email' placeholder='Vložte Váš email . . .' className='mb-6 !max-w-[290px]  placeholder:text-gray-100 border  border-solid rounded-md w-full p-4 focus:outline-none focus:border-2 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0 ' />

                    <textarea rows={10} placeholder='Napíšte Vašu správu . . .' className='mb-6 placeholder:text-gray-100 border  border-solid rounded-md w-full p-4 focus:outline-none focus:border-2 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0' />

                    <div className='mb-12'>
                        <Button type='submit' className='!text-base w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white '>Odoslať</Button>
                    </div>
                </form>
            </div>
        
    )
}

export default Support