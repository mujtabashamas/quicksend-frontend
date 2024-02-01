import Button from 'components/Button'
import Input from 'components/Input'
import React from 'react'

function PublicContract() {
    return (
        <div className='max-w-[1440px] w-full mx-auto px-4 my-[40px] md:my-[90px]'>
            <div className='max-w-[920px] mx-auto px-3 md:px-0'>
                <h1 className='text-[32px] md:text-4xl font-medium mb-5'>Kontaktný formulár</h1>
                <p className='text-lg font-normal mb-7 md:mb-6 '>Ďakujeme, že nám pomáhate zlepšovať službu QuickSend. Ak máte technické problémy alebo otázky týkajúce sa
                    samotnej služby, najprv si, prosím, pozrite <span className='text-cyan'> často kladené otázky</span>. Je dosť možné, že Vaša otázka je tam už
                    zodpovedaná.</p>

                <p className='text-lg font-bold mb-5 md:mb-6 '>Aby sme Vám dokázali čo najlepšie pomôcť, poskytnite nám, prosím, čo najúplnejšie údaje a opis problému.</p>

                <p className='text-lg font-normal mb-5 md:mb-6 '>Berte, prosím, na vedomie, že Vaše otázky nie sú spracovávané strojovo. Odpovede odosielame vždy v
                    najkratšom možnom čase, v tejto chvíli však vybavujeme otázky zákazníkov, ktorí nás kontaktovali pred Vami.</p>

                <p className='text-lg font-normal mb-5 md:mb-9'>Na neslušné, hrubé a vulgárne e-maily nebudeme nijako reagovať. Ďakujeme za pochopenie.</p>

                <p className='text-lg font-normal mb-[50px] md:mb-9'>Odoslaním formulára beriete na vedomie <a href='https://example.vercel.app/gdpr' className='text-cyan'>Informácie o spracovaní osobných údajov.</a></p>

                <form>
                    <Input type='email' placeholder='info@example.com' className='mb-6 !md:max-w-[290px] !bg-gray-200 !placeholder:text-gray-30' />

                    <textarea rows={10} placeholder='Napíšte Vašu správu . . .' className='mb-6 placeholder:text-gray-100 border border-gray-200 rounded-md w-full p-4 focus:outline-none focus:shadow-outline' />

                    <div className=''>
                        <Button type='submit' className=' w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white '>Odoslať</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PublicContract