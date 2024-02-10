import { addSupport } from '../../api/index';
import Button from 'components/Button'
import Input from 'components/Input'
import React from 'react'
import { toast } from 'react-toastify';

function Support() {
    const [email, setEmail] = React.useState('');
    const [body, setBody] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        
        if(email.trim() === '') {
            toast.error('Please enter an email');
            setLoading(false);
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            toast.error('Please enter a valid email');
            setLoading(false);
            return;
        }

        if (body.trim() === '') {
            toast.error('Please enter a message');
            setLoading(false);
            return;
        }

        addSupport({ subject: email, body: body })
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }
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

            <form onSubmit={(e) => handleSubmit(e)}>
                <Input type='email' placeholder='Vložte Váš email . . .' className='mb-6 !max-w-[290px]  placeholder:text-gray-100 border  border-solid rounded-md w-full p-4 focus:outline-none focus:border-2 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0 ' value={email} onChange={(e) => setEmail(e.target.value)} />

                <textarea rows={10} placeholder='Napíšte Vašu správu . . .' className='mb-6 placeholder:text-gray-100 border  border-solid rounded-md w-full p-4 focus:outline-none focus:border-2 focus:border-gray-200 border-gray-200 focus-within:outline-none  focus-within:ring-0' value={body} onChange={(e) => setBody(e.target.value)} />

                <div className='mb-12'>
                    <Button type='submit' className='!text-base w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white '>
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
                            Odoslať
                        </span>
                    </Button>
                </div>
            </form>
        </div>

    )
}

export default Support